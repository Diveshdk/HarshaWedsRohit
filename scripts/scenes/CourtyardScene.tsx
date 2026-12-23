import { cuspedArchPath, jharokhaPath } from "@/lib/arch";

/* Scene 3 — the zenana courtyard at dusk: arcades, jharokhas,
   a lotus fountain, rangoli, diyas and marigolds. */

const svgProps = {
  viewBox: "0 0 1600 1000",
  preserveAspectRatio: "xMidYMid slice",
  className: "absolute inset-0 size-full",
  "aria-hidden": true,
} as const;

export function CourtyardSky() {
  return (
    <svg {...svgProps}>
      <defs>
        <linearGradient id="cy-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1f1428" />
          <stop offset=".55" stopColor="#4a2238" />
          <stop offset="1" stopColor="#8a3c3c" />
        </linearGradient>
      </defs>
      <rect x="-400" width="2400" height="1000" fill="url(#cy-sky)" />
      <path d="M1210 120a34 34 0 1 0 30 50 28 28 0 1 1-30-50z" fill="#f3e3c0" opacity=".9" />
      {[
        [220, 90], [380, 160], [520, 70], [1010, 110], [1120, 60], [1380, 150], [1480, 80], [700, 40], [900, 150],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 3 ? 1.4 : 2} fill="#f7ead2" opacity={0.5 + (i % 3) * 0.2} />
      ))}
    </svg>
  );
}

function HangingLamp({ x, y }: { x: number; y: number }) {
  return (
    <g className="sway" style={{ animationDelay: `${-x / 300}s` }}>
      <line x1={x} y1={y - 40} x2={x} y2={y} stroke="#4a2a14" strokeWidth="1.5" />
      
      <path d={`M${x - 9} ${y}h18l-3 22h-12z`} fill="#b08a45" />
      <path d={`M${x - 6} ${y + 6}h12l-2 12h-8z`} fill="#ffd98a" />
    </g>
  );
}

export function CourtyardFacade() {
  const arches = 7;
  const ax = 170;
  const aw = 1260 / arches;
  return (
    <svg {...svgProps}>
      <defs>
        <radialGradient id="cy-glow">
          <stop offset="0" stopColor="#ffd27f" stopOpacity=".75" />
          <stop offset=".45" stopColor="#ffbe5c" stopOpacity=".28" />
          <stop offset="1" stopColor="#ffbe5c" stopOpacity="0" />
        </radialGradient>
        <pattern id="cy-stone" width="70" height="36" patternUnits="userSpaceOnUse">
          <rect width="70" height="36" fill="#e8c9a0" />
          <path d="M0 17.5H70M0 35.5H70M35 0V18M0 18V36M70 18V36" stroke="#d3ad80" strokeWidth="1" />
        </pattern>
        <pattern id="cy-jali" width="12" height="12" patternUnits="userSpaceOnUse">
          <rect width="12" height="12" fill="#6b2f22" />
          <path d="M6 0l6 6-6 6-6-6z" fill="none" stroke="#e2b98a" strokeWidth="1.5" />
        </pattern>
      </defs>
      {/* roofline chhatris */}
      {[300, 1300].map((x) => (
        <g key={x} transform={`translate(${x} 300)`}>
          {[-40, -14, 14, 40].map((px) => (
            <rect key={px} x={px - 3} y="-46" width="6" height="46" fill="#d1a678" />
          ))}
          <rect x="-54" y="-54" width="108" height="9" fill="#e0bb8e" />
          <path d="M-46 -54c0-32 20-54 46-58 26 4 46 26 46 58z" fill="#ecd2ab" />
          <path d="M0 -112v-18" stroke="#b08a45" strokeWidth="3" />
        </g>
      ))}
      <g transform="translate(800 250)">
        <rect x="-110" y="0" width="220" height="70" fill="#e8c9a0" />
        <path d="M-100 0c0-60 44-104 100-110 56 6 100 50 100 110z" fill="#f0d9b6" />
        <path d="M-100 0c0-60 44-104 100-110-30 16-56 56-56 110z" fill="#ddbb90" />
        <path d="M0 -110v-26" stroke="#b08a45" strokeWidth="4" />
        <circle cy="-140" r="6" fill="#b08a45" />
      </g>
      {/* side wings so wide screens never see past the courtyard */}
      <rect x="-400" y="330" width="2400" height="450" fill="url(#cy-stone)" />
      <rect x="-400" y="330" width="2400" height="450" fill="#7a4a30" opacity=".25" />
      {/* main facade */}
      <rect x="120" y="320" width="1360" height="460" fill="url(#cy-stone)" />
      <rect x="110" y="304" width="1380" height="18" fill="#cfa274" />
      {Array.from({ length: 58 }).map((_, i) => (
        <path key={i} d={`M${112 + i * 23.6} 304v-12q10.8-12 21.6 0v12z`} fill="#e8c9a0" />
      ))}
      {/* upper storey: jharokhas */}
      {[230, 420, 1180, 1370].map((x) => (
        <g key={x} transform={`translate(${x - 50} 360)`}>
          <path d="M-12 0h124l-14 -16H2z" fill="#cfa274" />
          <rect width="100" height="120" fill="#ecd2ab" />
          <path d={jharokhaPath(80, 100, 0.3)} transform="translate(10 10)" fill="url(#cy-jali)" />
          <path d="M-6 120h112l-10 12H4z" fill="#cfa274" />
          {[12, 50, 88].map((bx) => (
            <path key={bx} d={`M${bx - 6} 132h12l-6 16z`} fill="#c0956a" />
          ))}
        </g>
      ))}
      {/* the grand central balcony with a bangaldar (curved) roof */}
      <g transform="translate(800 340)">
        <path d="M-170 26c40-30 300-30 340 0l-12 14h-316z" fill="#cfa274" />
        <path d="M-160 26c40-26 280-26 320 0" fill="none" stroke="#a4492f" strokeWidth="3" />
        <rect x="-150" y="40" width="300" height="150" fill="#f0d9b6" />
        {[-100, 0, 100].map((cx) => (
          <path key={cx} d={cuspedArchPath(80, 130, 0.42, 3)} transform={`translate(${cx - 40} 52)`} fill="#7a3426" />
        ))}
        {[-100, 0, 100].map((cx) => (
          <ellipse key={`g${cx}`} cx={cx} cy="150" rx="34" ry="34" fill="url(#cy-glow)" />
        ))}
        <rect x="-160" y="190" width="320" height="14" fill="#cfa274" />
        <path d="M-150 204h300l-20 18h-260z" fill="#c0956a" />
      </g>
      {/* painted frieze between storeys */}
      <rect x="120" y="508" width="1360" height="22" fill="#a4492f" />
      {Array.from({ length: 56 }).map((_, i) => (
        <g key={i} transform={`translate(${134 + i * 24.3} 519)`}>
          <path d="M0 -7c4 3 4 11 0 14-4-3-4-11 0-14z" fill="#e7c48a" />
          <circle r="1.6" fill="#4e6b2c" cx="7" />
        </g>
      ))}
      {/* ground arcade */}
      {Array.from({ length: arches }).map((_, i) => {
        const x = ax + i * aw;
        return (
          <g key={i}>
            <path d={cuspedArchPath(aw - 34, 210, 0.42, 4)} transform={`translate(${x + 17} 556)`} fill="#6a2c20" />
            <path d={cuspedArchPath(aw - 34, 210, 0.42, 4)} transform={`translate(${x + 17} 556)`} fill="none" stroke="#c0956a" strokeWidth="4" />
            <ellipse cx={x + aw / 2} cy="680" rx="70" ry="80" fill="url(#cy-glow)" />
            <HangingLamp x={x + aw / 2} y={640} />
            {/* drapes tied back in each arch */}
            <path d={`M${x + 22} 600c18 40 18 100 4 160h-6c8-60 6-120 2-160z`} fill="#a4492f" opacity=".85" />
            <path d={`M${x + aw - 22} 600c-18 40-18 100-4 160h6c-8-60-6-120-2-160z`} fill="#a4492f" opacity=".85" />
          </g>
        );
      })}
      <rect x="120" y="766" width="1360" height="14" fill="#cfa274" />
    </svg>
  );
}

function Rangoli({ x, y }: { x: number; y: number }) {
  const ring = (n: number, r: number, rx: number, ry: number, fill: string) =>
    Array.from({ length: n }).map((_, i) => (
      <ellipse key={`${r}-${i}`} rx={rx} ry={ry} transform={`rotate(${(360 / n) * i}) translate(0 ${-r})`} fill={fill} />
    ));
  return (
    <g transform={`translate(${x} ${y}) scale(1 .32)`}>
      <circle r="150" fill="#f3e6d2" />
      <circle r="150" fill="none" stroke="#a4492f" strokeWidth="8" />
      {ring(24, 120, 12, 22, "#e0912f")}
      {ring(16, 84, 14, 26, "#5a1e25")}
      {ring(12, 50, 10, 20, "#f0b443")}
      <circle r="24" fill="#a4492f" />
      <circle r="10" fill="#f6e2b4" />
    </g>
  );
}

function FloorDiya({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="-10" rx="26" ry="20" fill="url(#cy-floor-glow)" />
      <path className="flame" d="M0 -20c-4 6-4 11 0 14 4-3 4-8 0-14z" fill="#f7b544" />
      <path d="M-10 -4h20c-2 6-6 8-10 8s-8-2-10-8z" fill="#a4492f" />
    </g>
  );
}

export function CourtyardFloor() {
  const diyas = [0.12, 0.3, 0.52, 0.78, 1.05];
  return (
    <svg {...svgProps}>
      <defs>
        <radialGradient id="cy-floor-glow">
          <stop offset="0" stopColor="#ffd27f" stopOpacity=".7" />
          <stop offset="1" stopColor="#ffbe5c" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="-400" y="780" width="2400" height="220" fill="#efe2cf" />
      {/* marble inlay lines converging on the fountain */}
      {Array.from({ length: 17 }).map((_, i) => {
        const bx = -400 + i * 150;
        return <line key={i} x1={800 + (bx - 800) * 0.18} y1="780" x2={bx} y2="1000" stroke="#d8c3a2" strokeWidth="1.5" />;
      })}
      {[796, 820, 858, 912, 990].map((y) => (
        <line key={y} x1="-400" y1={y} x2="2000" y2={y} stroke="#d8c3a2" strokeWidth="1.5" />
      ))}
      <Rangoli x={800} y={950} />
      {/* lotus fountain */}
      <g>
        <ellipse cx="800" cy="842" rx="200" ry="40" fill="#c99f78" />
        <ellipse cx="800" cy="836" rx="188" ry="34" fill="#7aa3a0" />
        <ellipse cx="800" cy="836" rx="188" ry="34" fill="#9cc2bd" opacity=".5" />
        <ellipse className="ripple" cx="800" cy="836" rx="120" ry="20" fill="none" stroke="#e6f1ee" strokeWidth="2" />
        <ellipse className="ripple" cx="800" cy="836" rx="120" ry="20" fill="none" stroke="#e6f1ee" strokeWidth="2" style={{ animationDelay: "-1.6s" }} />
        {/* lotus spout */}
        {[-28, -14, 0, 14, 28].map((a, i) => (
          <ellipse key={i} cx="800" cy="826" rx="9" ry="22" transform={`rotate(${a} 800 840)`} fill={i % 2 ? "#e3a9a0" : "#f0c6bc"} />
        ))}
        {/* jets */}
        {[-1, -0.5, 0, 0.5, 1].map((k) => (
          <path
            key={k}
            className="water"
            d={`M800 806 Q${800 + k * 70} ${730 - (1 - Math.abs(k)) * 30} ${800 + k * 130} 830`}
            fill="none"
            stroke="#e9f4f1"
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity=".85"
          />
        ))}
        {/* floating petals */}
        {[[700, 840], [880, 832], [760, 848], [930, 846]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="5" fill={i % 2 ? "#e0912f" : "#c2346f"} opacity=".9" />
        ))}
        {/* diyas on the rim */}
        {Array.from({ length: 9 }).map((_, i) => {
          const a = Math.PI * (0.08 + (0.84 * i) / 8);
          return <FloorDiya key={i} x={800 - Math.cos(a) * 196} y={846 + Math.sin(a) * 34} s={0.8} />;
        })}
      </g>
      {/* diyas lining the walkway */}
      {diyas.flatMap((t) =>
        [-1, 1].map((side) => (
          <FloorDiya key={`${t}${side}`} x={800 + side * (240 + 520 * t)} y={790 + 210 * t} s={0.7 + t * 1.3} />
        )),
      )}
    </svg>
  );
}

/** The baradari pillars you stand between — moves fastest as you walk in. */
export function CourtyardFrame() {
  return (
    <svg {...svgProps}>
      <defs>
        <pattern id="cy-pillar" width="20" height="20" patternUnits="userSpaceOnUse">
          <rect width="20" height="20" fill="#d9b48a" />
          <path d="M10 2l8 8-8 8-8-8z" fill="none" stroke="#c49a6e" strokeWidth="1" />
        </pattern>
      </defs>
      {/* the great cusped arch you look out through */}
      <mask id="cy-frame-hole">
        <rect x="-200" y="-100" width="2000" height="1300" fill="white" />
        <path d={cuspedArchPath(1300, 940, 0.4, 5)} transform="translate(150 90)" fill="black" />
      </mask>
      <rect x="-200" y="-100" width="2000" height="1300" fill="#cfa274" mask="url(#cy-frame-hole)" />
      <path d={cuspedArchPath(1300, 940, 0.4, 5)} transform="translate(150 90)" fill="none" stroke="#a77a4f" strokeWidth="6" />
      {/* pillars */}
      {[0, 1450].map((x) => (
        <g key={x}>
          <rect x={x} y="0" width="150" height="1000" fill="url(#cy-pillar)" />
          <rect x={x + 10} y="0" width="10" height="1000" fill="#c0956a" />
          <rect x={x + 130} y="0" width="10" height="1000" fill="#c0956a" />
          {/* capital and base */}
          <rect x={x - 10} y="250" width="170" height="26" fill="#b98a5e" />
          <path d={`M${x} 276h150l-20 30H${x + 20}z`} fill="#c99a6a" />
          <rect x={x - 10} y="900" width="170" height="100" fill="#b98a5e" />
          <path d={`M${x + 20} 870h110l20 30H${x}z`} fill="#c99a6a" />
          {/* a carved vase-and-foliage panel */}
          <path d={`M${x + 75} 520c-30 0-40 30-30 60 10 30 50 30 60 0 10-30 0-60-30-60z`} fill="#c0956a" />
          <path d={`M${x + 75} 520v-60M${x + 75} 470c-20-10-30-30-26-50M${x + 75} 470c20-10 30-30 26-50`} stroke="#a77a4f" strokeWidth="3" fill="none" />
        </g>
      ))}
      {/* fabric swags between pillars */}
      <g className="sway" style={{ transformOrigin: "50% 0%" }}>
        <path d="M100 40C400 220 1200 220 1500 40v26C1200 250 400 250 100 66z" fill="#7a2230" />
        <path d="M100 66C400 250 1200 250 1500 66v14C1200 268 400 268 100 80z" fill="#b08a45" opacity=".8" />
        <path d="M120 20C420 150 1180 150 1480 20v24C1180 180 420 180 120 44z" fill="#d9822b" />
      </g>
      {/* marigold ladis */}
      {[230, 330, 430, 1170, 1270, 1370].map((x, i) => (
        <g key={x} className="sway" style={{ animationDelay: `${-i * 0.7}s` }}>
          <line x1={x} y1="0" x2={x} y2={160 + (i % 3) * 50} stroke="#6d4a22" />
          {Array.from({ length: 8 + (i % 3) * 3 }).map((_, k) => (
            <circle key={k} cx={x} cy={10 + k * 17} r="8" fill={k % 4 === 3 ? "#f2c14a" : "#e0912f"} />
          ))}
          <path d={`M${x - 6} ${150 + (i % 3) * 50 + 22}l6 12 6-12z`} fill="#b08a45" />
        </g>
      ))}
      {/* a brass bell in the centre */}
      <g className="sway">
        <line x1="800" y1="0" x2="800" y2="86" stroke="#6d4a22" strokeWidth="2" />
        <path d="M786 86c0-14 6-20 14-20s14 6 14 20l4 10h-36z" fill="#b08a45" />
        <circle cx="800" cy="100" r="4" fill="#8a6a2a" />
      </g>
    </svg>
  );
}
