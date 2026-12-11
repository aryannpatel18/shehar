import * as THREE from "three";
import * as maplibregl from "maplibre-gl";
import type { CustomLayerInterface, Map as MLMap } from "maplibre-gl";
import type { Place } from "@/data/types";
import { buildLandmark } from "./landmarks";

interface Item { place: Place; scene: THREE.Scene; born: number; day: THREE.Group; dusk: THREE.Group; flood: THREE.Group }

/**
 * A MapLibre custom layer that draws the 3D landmark models with three.js,
 * each placed at its real coordinates (and terrain height) with a "rise from the ground" animation.
 *
 * Precision: a model's position in mercator units (~0.7) and its metre scale (~1e-8) must not be
 * combined on the GPU in 32-bit floats, or the faces z-fight into speckles. So each model's full
 * matrix (MapLibre's projection x the model's placement) is built here in 64-bit JS numbers and
 * the model is drawn at the origin with that as the camera's projection.
 */
export class LandmarkLayer implements CustomLayerInterface {
  id = "landmarks";
  type = "custom" as const;
  renderingMode = "3d" as const;
  private map!: MLMap;
  private renderer!: THREE.WebGLRenderer;
  private camera = new THREE.Camera();
  private items: Item[] = [];
  private selected: string | null = null;
  private rotX = new THREE.Matrix4().makeRotationX(Math.PI / 2);

  constructor(private places: Place[]) {}

  /** Night: moonlight on every model, and warm floodlights from below on the monuments that are lit up. */
  private nightLights(flood: boolean) {
    const g = new THREE.Group();
    g.add(new THREE.AmbientLight(0x5868a8, flood ? 0.7 : 0.55));
    g.add(new THREE.HemisphereLight(0x8094d8, 0x1a1830, 0.9));
    if (flood) {
      const up = new THREE.DirectionalLight(0xffb45e, 3.2);
      up.position.set(0.5, -0.35, 0.8).normalize();
      const side = new THREE.DirectionalLight(0xffd08a, 1.8);
      side.position.set(-0.7, 0.3, 0.6).normalize();
      g.add(up, side, new THREE.AmbientLight(0xffa04a, 0.5));
    }
    g.visible = false;
    return g;
  }

  setNight(on: boolean, lit: Set<string>) {
    for (const it of this.items) {
      const glow = on && lit.has(it.place.id);
      it.day.visible = !on;
      it.dusk.visible = on && !glow;
      it.flood.visible = glow;
    }
    this.map?.triggerRepaint();
  }

  private lights() {
    const g = new THREE.Group();
    g.add(new THREE.AmbientLight(0xfff6ea, 1.1));
    g.add(new THREE.HemisphereLight(0xfff3df, 0xb08a64, 1.4));
    const sun = new THREE.DirectionalLight(0xffffff, 2.4);
    sun.position.set(-0.6, 1, -0.4).normalize();
    g.add(sun);
    return g;
  }

  onAdd(map: MLMap, gl: WebGLRenderingContext | WebGL2RenderingContext) {
    this.map = map;
    const now = performance.now();
    this.places.forEach((p, i) => {
      if (!p.model) return;
      const model = buildLandmark(p.model.kind, p.model.size, p.model.color);
      model.rotation.y = -((p.model.rotation ?? 0) * Math.PI) / 180;
      model.traverse((o) => { o.frustumCulled = false; });
      const scene = new THREE.Scene();
      const day = this.lights(), dusk = this.nightLights(false), flood = this.nightLights(true);
      scene.add(day, dusk, flood, model);
      this.items.push({ place: p, scene, born: now + 300 + i * 90, day, dusk, flood });
    });
    this.renderer = new THREE.WebGLRenderer({ canvas: map.getCanvas(), context: gl as WebGL2RenderingContext, antialias: true });
    this.renderer.autoClear = false;
  }

  select(id: string | null) { this.selected = id; this.map?.triggerRepaint(); }

  render(_gl: WebGLRenderingContext | WebGL2RenderingContext, options: { defaultProjectionData: { mainMatrix: ArrayLike<number> } }) {
    const now = performance.now();
    let animating = false;
    const main = new THREE.Matrix4().fromArray(Array.from(options.defaultProjectionData.mainMatrix));
    this.renderer.resetState();
    for (const it of this.items) {
      const lngLat: [number, number] = [it.place.ll[1], it.place.ll[0]];
      const elev = this.map.queryTerrainElevation?.(lngLat) ?? 0;
      const merc = maplibregl.MercatorCoordinate.fromLngLat(lngLat, elev ?? 0);
      const s = merc.meterInMercatorCoordinateUnits();
      // Rise animation with a soft overshoot, and a gentle pulse on the selected landmark
      const t = Math.min(1, Math.max(0, (now - it.born) / 900));
      const ease = t === 1 ? 1 : 1 - Math.pow(1 - t, 3) * Math.cos(t * 4);
      if (t < 1) animating = true;
      const sel = this.selected === it.place.id;
      if (sel) animating = true;
      const pulse = sel ? 1 + 0.06 * Math.sin(now / 180) : 1;
      const placement = new THREE.Matrix4()
        .makeTranslation(merc.x, merc.y, merc.z)
        .scale(new THREE.Vector3(s * pulse, -s * pulse, s * Math.max(0.001, ease) * pulse))
        .multiply(this.rotX);
      this.camera.projectionMatrix = main.clone().multiply(placement);
      this.camera.projectionMatrixInverse.copy(this.camera.projectionMatrix).invert();
      this.renderer.render(it.scene, this.camera);
    }
    if (animating) this.map.triggerRepaint();
  }

  onRemove() { this.renderer?.dispose(); }
}
