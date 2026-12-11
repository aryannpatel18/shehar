/**
 * Flat paper-cut silhouettes of Indian landmark types, drawn in a 200 x 200 box
 * with the ground at y = 200. Used on the home page hero and the city cards.
 * Each shape has a light face (fill) and a shaded side (shade) for a cut-paper feel.
 */
export type Silhouette = "fort" | "palace" | "facade" | "gate" | "temple" | "dome" | "station" | "minar" | "beach";

interface P { fill: string; shade: string; detail?: string }

function Fort({ fill, shade, detail = "rgba(0,0,0,.18)" }: P) {
  return (
    <g>
      <path d="M0 200V120h12v-8h8v8h12v-8h8v8h12v-8h8v8h12v-8h8v8h12v-8h8v8h12v-8h8v8h12v-8h8v8h12v-8h8v8h12v-8h8v8h12v80z" fill={fill} />
      <rect x="0" y="150" width="200" height="50" fill={shade} opacity=".35" />
      {[18, 100, 182].map((x) => (
        <g key={x}>
          <rect x={x - 14} y="96" width="28" height="104" rx="6" fill={fill} />
          <rect x={x} y="96" width="14" height="104" rx="4" fill={shade} opacity=".5" />
          <path d={`M${x - 16} 98a16 14 0 0 1 32 0z`} fill={shade} />
        </g>
      ))}
      <path d="M86 200v-30a14 14 0 0 1 28 0v30z" fill={detail} />
      <rect x="60" y="70" width="80" height="34" fill={fill} />
      <rect x="100" y="70" width="40" height="34" fill={shade} opacity=".45" />
      <path d="M70 70a10 10 0 0 1 20 0zM110 70a10 10 0 0 1 20 0z" fill={shade} />
    </g>
  );
}

function Palace({ fill, shade, detail = "rgba(0,0,0,.18)" }: P) {
  return (
    <g>
      <rect x="0" y="130" width="200" height="70" fill={fill} />
      <rect x="0" y="176" width="200" height="24" fill={shade} opacity=".35" />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${12 + i * 21} 200v-18a6 6 0 0 1 12 0v18z`} fill={detail} />)}
      <rect x="86" y="40" width="28" height="90" fill={fill} />
      <rect x="100" y="40" width="14" height="90" fill={shade} opacity=".45" />
      <circle cx="100" cy="62" r="7" fill={detail} />
      <path d="M82 40 100 12l18 28z" fill={shade} />
      {[20, 60, 140, 180].map((x) => <path key={x} d={`M${x - 14} 130a14 16 0 0 1 28 0z`} fill={shade} />)}
      {[40, 160].map((x) => (<g key={x}><rect x={x - 9} y="110" width="18" height="20" fill={fill} /><path d={`M${x - 11} 110a11 12 0 0 1 22 0z`} fill="#fff" opacity=".9" /></g>))}
    </g>
  );
}

function Facade({ fill, shade, detail = "rgba(0,0,0,.2)" }: P) {
  const tiers = [0, 1, 2, 3, 4];
  return (
    <g>
      {tiers.map((t) => {
        const w = 190 - t * 34, x = 100 - w / 2, y = 200 - (t + 1) * 30;
        return (
          <g key={t}>
            <rect x={x} y={y} width={w} height="30" fill={fill} />
            {Array.from({ length: Math.max(1, Math.floor(w / 14)) }, (_, i) => (
              <path key={i} d={`M${x + 4 + i * 14} ${y + 26}v-12a5 6 0 0 1 10 0v12z`} fill={detail} />
            ))}
            <rect x={x} y={y + 24} width={w} height="6" fill={shade} opacity=".5" />
          </g>
        );
      })}
      <path d="M86 50a14 16 0 0 1 28 0z" fill="#fff" opacity=".9" />
    </g>
  );
}

function Gate({ fill, shade }: P) {
  return (
    <g>
      <path d="M10 200V70h180v130h-54v-60a36 40 0 0 0-72 0v60z" fill={fill} />
      <path d="M136 200v-60a36 40 0 0 0-8-26l8-44h54v130z" fill={shade} opacity=".35" />
      <rect x="4" y="58" width="192" height="14" fill={shade} />
      {[30, 100, 170].map((x) => (<g key={x}><rect x={x - 10} y="34" width="20" height="24" fill={fill} /><path d={`M${x - 13} 36a13 14 0 0 1 26 0z`} fill={shade} /></g>))}
    </g>
  );
}

function Temple({ fill, shade }: P) {
  return (
    <g>
      <rect x="10" y="176" width="180" height="24" fill={shade} />
      <rect x="20" y="130" width="70" height="46" fill={fill} />
      <path d="M18 130a37 30 0 0 1 74 0z" fill={shade} />
      <path d="M100 176V120c0-30 10-60 30-96 20 36 30 66 30 96v56z" fill={fill} />
      <path d="M130 24c20 36 30 66 30 96v56h-30z" fill={shade} opacity=".45" />
      {[150, 130, 110, 90, 70, 50].map((y) => <rect key={y} x={104 + (150 - y) / 10} y={y} width={52 - (150 - y) / 5} height="3" fill="rgba(0,0,0,.15)" />)}
      <rect x="129" y="4" width="2" height="22" fill={shade} />
      <path d="M131 4h16l-4 5 4 5h-16z" fill="#ff7a1a" />
    </g>
  );
}

function Dome({ fill, shade }: P) {
  return (
    <g>
      <rect x="20" y="186" width="160" height="14" fill={shade} />
      <rect x="50" y="110" width="100" height="76" fill={fill} />
      <path d="M100 110h50v76h-50z" fill={shade} opacity=".35" />
      <path d="M90 186v-40a10 12 0 0 1 20 0v40z" fill="rgba(0,0,0,.18)" />
      <path d="M58 110c0-40 18-62 42-74 24 12 42 34 42 74z" fill={fill} />
      <path d="M100 36c24 12 42 34 42 74h-42z" fill={shade} opacity=".35" />
      <rect x="98" y="16" width="4" height="22" fill={shade} />
      {[24, 176].map((x) => (<g key={x}><rect x={x - 5} y="70" width="10" height="116" fill={fill} /><path d={`M${x - 8} 72a8 9 0 0 1 16 0z`} fill={shade} /></g>))}
    </g>
  );
}

function Station({ fill, shade }: P) {
  return (
    <g>
      <rect x="0" y="120" width="200" height="80" fill={fill} />
      <rect x="0" y="180" width="200" height="20" fill={shade} opacity=".35" />
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${10 + i * 24} 172v-26a8 10 0 0 1 16 0v26z`} fill="rgba(0,0,0,.18)" />)}
      <rect x="76" y="70" width="48" height="50" fill={fill} />
      <path d="M72 72c0-30 12-44 28-52 16 8 28 22 28 52z" fill="#6f8a6a" />
      <path d="M100 20c16 8 28 22 28 52h-28z" fill="#5a7356" />
      {[10, 50, 150, 190].map((x) => <path key={x} d={`M${x - 8} 120l8-30 8 30z`} fill={shade} />)}
    </g>
  );
}

function Minar({ fill, shade }: P) {
  return (
    <g>
      <path d="M78 200 86 20h28l8 180z" fill={fill} />
      <path d="M100 20h14l8 180h-22z" fill={shade} opacity=".4" />
      {[60, 100, 140, 175].map((y) => <rect key={y} x={78 + (200 - y) * 0.04 - 6} y={y} width={44 - (200 - y) * 0.08 + 12} height="6" fill={shade} />)}
      <path d="M90 20a10 12 0 0 1 20 0z" fill={shade} />
    </g>
  );
}

function Beach({ fill, shade }: P) {
  return (
    <g>
      <circle cx="150" cy="78" r="26" fill={shade} />
      <path d="M86 200c4-46 10-92 30-128l7 3c-18 36-23 80-25 125z" fill={fill} />
      <path d="M118 72c-22-16-50-16-70 2 22-6 44-4 62 6zM118 72c-6-24-26-40-52-40 20 8 34 22 42 40zM120 72c14-20 38-28 62-20-22 2-42 12-54 26zM120 74c24-4 46 6 56 26-16-12-36-18-54-18zM116 76c-16 8-26 26-26 46 6-18 18-32 32-40z" fill={fill} />
      <path d="M0 168c25-10 50-10 75 0s50 10 75 0 35-8 50-4v36H0z" fill={fill} />
      <path d="M0 186c25-8 50-8 75 0s50 8 75 0 35-6 50-2v16H0z" fill={shade} opacity=".7" />
    </g>
  );
}

const MAP = { fort: Fort, palace: Palace, facade: Facade, gate: Gate, temple: Temple, dome: Dome, station: Station, minar: Minar, beach: Beach };

export function LandmarkShape({ kind, ...p }: P & { kind: Silhouette }) {
  const C = MAP[kind];
  return <C {...p} />;
}
