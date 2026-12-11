import * as THREE from "three";
import * as maplibregl from "maplibre-gl";
import type { CustomLayerInterface, Map as MLMap } from "maplibre-gl";
import type { Place } from "@/data/types";
import { buildLandmark } from "./landmarks";

interface Item { place: Place; group: THREE.Group; merc: maplibregl.MercatorCoordinate; born: number }

/**
 * A MapLibre custom layer that draws the 3D landmark models with three.js,
 * each placed at its real coordinates (and terrain height) with a "rise from the ground" animation.
 */
export class LandmarkLayer implements CustomLayerInterface {
  id = "landmarks";
  type = "custom" as const;
  renderingMode = "3d" as const;
  private map!: MLMap;
  private renderer!: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.Camera();
  private items: Item[] = [];
  private selected: string | null = null;

  constructor(private places: Place[]) {}

  onAdd(map: MLMap, gl: WebGLRenderingContext | WebGL2RenderingContext) {
    this.map = map;
    this.scene.add(new THREE.AmbientLight(0xfff6ea, 1.1));
    this.scene.add(new THREE.HemisphereLight(0xfff3df, 0xb08a64, 1.4));
    const sun = new THREE.DirectionalLight(0xffffff, 2.4);
    sun.position.set(-0.6, 1, -0.4).normalize();
    this.scene.add(sun);
    const now = performance.now();
    this.places.forEach((p, i) => {
      if (!p.model) return;
      const group = buildLandmark(p.model.kind, p.model.size, p.model.color);
      group.rotation.y = -((p.model.rotation ?? 0) * Math.PI) / 180;
      group.userData.id = p.id;
      const holder = new THREE.Group();
      holder.add(group);
      this.scene.add(holder);
      this.items.push({ place: p, group: holder, merc: maplibregl.MercatorCoordinate.fromLngLat([p.ll[1], p.ll[0]], 0), born: now + 300 + i * 90 });
    });
    this.renderer = new THREE.WebGLRenderer({ canvas: map.getCanvas(), context: gl as WebGL2RenderingContext, antialias: true });
    this.renderer.autoClear = false;
  }

  select(id: string | null) { this.selected = id; this.map?.triggerRepaint(); }

  render(_gl: WebGLRenderingContext | WebGL2RenderingContext, options: { defaultProjectionData: { mainMatrix: ArrayLike<number> } }) {
    const now = performance.now();
    let animating = false;
    const m = new THREE.Matrix4().fromArray(options.defaultProjectionData.mainMatrix as number[]);
    for (const it of this.items) {
      const elev = this.map.queryTerrainElevation?.([it.place.ll[1], it.place.ll[0]]) ?? 0;
      const merc = maplibregl.MercatorCoordinate.fromLngLat([it.place.ll[1], it.place.ll[0]], elev ?? 0);
      const s = merc.meterInMercatorCoordinateUnits();
      // Rise animation with a soft overshoot
      const t = Math.min(1, Math.max(0, (now - it.born) / 900));
      const ease = t === 1 ? 1 : 1 - Math.pow(1 - t, 3) * Math.cos(t * 4);
      if (t < 1) animating = true;
      const pulse = this.selected === it.place.id ? 1 + 0.06 * Math.sin(now / 180) : 1;
      if (this.selected === it.place.id) animating = true;
      it.group.matrixAutoUpdate = false;
      it.group.matrixWorldNeedsUpdate = true;
      it.group.matrix = new THREE.Matrix4()
        .makeTranslation(merc.x, merc.y, merc.z)
        .scale(new THREE.Vector3(s * pulse, -s * pulse, s * Math.max(0.001, ease) * pulse))
        .multiply(new THREE.Matrix4().makeRotationX(Math.PI / 2));
    }
    this.camera.projectionMatrix = m;
    this.renderer.resetState();
    this.renderer.render(this.scene, this.camera);
    if (animating) this.map.triggerRepaint();
  }

  onRemove() { this.renderer?.dispose(); }
}
