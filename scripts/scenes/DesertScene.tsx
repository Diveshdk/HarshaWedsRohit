/* Scene 1 — the road across the Thar to a palace on the hill.
   Every layer shares the same 1600×1000 viewBox (xMidYMid slice) so the
   camera can dolly toward a single vanishing point: the palace gate. */

const VB = "0 0 1600 1000";
const svgProps = {
  viewBox: VB,
  preserveAspectRatio: "xMidYMid slice",
  className: "absolute inset-0 size-full",
  "aria-hidden": true,
} as const;

function Bird({ x, y, s = 1, delay = 0 }: { x: number; y: number; s?: number; delay?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path className="flap" style={{ animationDelay: `${delay}s` }} d="M-10 0 Q-5 -5 0 0 Q5 -5 10 0" stroke="#3a1f22" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </g>
  );
}

function PalaceWindows({ x, y, cols, rows, w = 8, h = 12, gx = 16, gy = 22, lit = 0.85 }: { x: number; y: number; cols: number; rows: number; w?: number; h?: number; gx?: number; gy?: number; lit?: number }) {
  const out = [];
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const on = (r * 7 + c * 3) % 5 !== 0;
      const px = x + c * gx;
      const py = y + r * gy;
      out.push(
        <path
          key={`${r}-${c}`}
          d={`M${px} ${py + h}V${py + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${py + h}z`}
          fill={on ? "#f6c46a" : "#6e3326"}
          opacity={on ? lit : 0.9}
        />,
      );
    }
  return <g>{out}</g>;
}

function MiniChhatri({ x, y, s = 1, fill = "#9c5241" }: { x: number; y: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={fill}>
      <path d="M0 -40l1.5 6h-3z" />
      <path d="M-14 -16c0-10 6-17 14-18 8 1 14 8 14 18z" />
      <rect x="-17" y="-16" width="34" height="3" />
      <rect x="-14" y="-13" width="3" height="13" />
      <rect x="11" y="-13" width="3" height="13" />
      <rect x="-1.5" y="-13" width="3" height="13" />
    </g>
  );
}

export function DesertSky() {
  return (
    <div
      className="absolute inset-0"
      style={{
        background:
          "linear-gradient(180deg, #33192b 0%, #5f2a38 22%, #9b4440 40%, #cf7343 55%, #e9a35b 64%, #f2cb8e 72%, #f0d4a2 100%)",
      }}
    >
      {/* the low sun, half behind the haze */}
      <div
        className="absolute left-1/2 top-[61%] aspect-square w-[26vmax] -translate-x-[78%] -translate-y-1/2 rounded-full"
        style={{ background: "radial-gradient(circle, #fff3cf 0 9%, #fbd88e 12%, rgba(246,184,104,.45) 30%, rgba(240,160,90,0) 62%)" }}
      />
    </div>
  );
}

export function DesertClouds() {
  return (
    <svg {...svgProps}>
      <g className="drift" opacity=".7">
        <path d="M120 250c80-18 220-20 330-6 40 5 20 18-30 20-110 6-260 6-300-14z" fill="#f2b487" opacity=".5" />
        <path d="M980 190c120-20 330-22 470-4 40 6 10 20-50 22-150 4-370 2-420-18z" fill="#f4c197" opacity=".45" />
        <path d="M560 330c70-10 200-10 260 0 20 4 0 12-40 13-90 2-200 0-220-13z" fill="#f6c99c" opacity=".55" />
      </g>
      <g className="drift" style={{ animationDuration: "55s", animationDirection: "alternate-reverse" }} opacity=".55">
        <path d="M-40 140c160-24 360-18 520 0 30 4 0 14-40 14-170 4-430 6-480-14z" fill="#d98a72" opacity=".45" />
        <path d="M1150 330c80-12 220-10 300 0 24 4 0 12-30 12-110 2-230 2-270-12z" fill="#eaa77a" opacity=".5" />
      </g>
    </svg>
  );
}

export function DesertBirds() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {[
        { top: "22%", dur: 38, delay: -4, s: 1 },
        { top: "28%", dur: 46, delay: -20, s: 0.8 },
      ].map((f, i) => (
        <div key={i} className="absolute left-0 w-full" style={{ top: f.top, animation: `fly ${f.dur}s linear ${f.delay}s infinite` }}>
          <svg viewBox="0 0 120 60" className="w-[min(14vw,120px)]" style={{ transform: `scale(${f.s})` }}>
            <Bird x={20} y={30} delay={0} />
            <Bird x={44} y={20} s={0.8} delay={0.2} />
            <Bird x={60} y={36} s={0.9} delay={0.45} />
            <Bird x={86} y={26} s={0.7} delay={0.1} />
          </svg>
        </div>
      ))}
    </div>
  );
}

export function DesertHills() {
  return (
    <svg {...svgProps}>
      <path d="M0 640c120-30 260-60 380-40 90 15 120-20 220-26 60-4 90 30 200 30 120 0 160-46 270-40 120 6 160 50 300 42 120-6 170-30 230-20V1000H0z" fill="#9a5552" opacity=".55" />
      <path d="M0 680c160-20 300-10 420 6 100 14 220-10 380-10s300 30 420 20c140-12 260-36 380-26V1000H0z" fill="#a9604f" opacity=".6" />
    </svg>
  );
}

/** The palace on its rocky hill — the destination of the journey. */
export function DesertPalace() {
  return (
    <svg {...svgProps}>
      {/* hill */}
      <path d="M300 720C420 700 470 650 540 622c60-24 460-24 520 0 70 28 120 78 240 98V1000H300z" fill="#7d4033" />
      <path d="M540 622c-40 30-90 58-150 80 70-8 120-30 170-62zM1060 622c40 30 80 54 140 74-60-4-110-28-160-60z" fill="#69352b" />
      {/* fort wall with bastions */}
      <g fill="#a3563f">
        <rect x="548" y="566" width="504" height="58" />
        {[560, 680, 920, 1040].map((x) => (
          <path key={x} d={`M${x - 22} 626V560q22-12 44 0v66z`} />
        ))}
        {Array.from({ length: 42 }).map((_, i) => (
          <rect key={i} x={550 + i * 12} y="558" width="7" height="9" />
        ))}
      </g>
      <g fill="#8a4434" opacity=".9">
        {[560, 680, 920, 1040].map((x) => (
          <rect key={x} x={x - 22} y="590" width="44" height="3" />
        ))}
      </g>
      {/* gate in the wall */}
      <path d="M786 626v-30a14 14 0 0 1 28 0v30z" fill="#4a2019" />
      <path d="M790 626v-28a10 10 0 0 1 20 0v28z" fill="#f2b45a" opacity=".55" />
      {/* palace blocks */}
      <g fill="#b2634a">
        <rect x="600" y="486" width="64" height="80" />
        <rect x="936" y="486" width="64" height="80" />
        <rect x="660" y="440" width="280" height="126" />
        <rect x="716" y="398" width="168" height="44" />
      </g>
      <g fill="#94503d">
        <rect x="600" y="486" width="64" height="5" />
        <rect x="936" y="486" width="64" height="5" />
        <rect x="660" y="440" width="280" height="6" />
        <rect x="716" y="398" width="168" height="5" />
        <rect x="660" y="500" width="280" height="4" />
      </g>
      {/* jharokha balconies */}
      {[700, 760, 840, 900].map((x) => (
        <g key={x} fill="#c47456">
          <path d={`M${x - 12} 470h24l-3 -10h-18z`} />
          <rect x={x - 10} y="470" width="20" height="16" />
          <path d={`M${x - 10} 486h20l-4 6h-12z`} />
        </g>
      ))}
      <PalaceWindows x={668} y={514} cols={17} rows={2} />
      <PalaceWindows x={610} y={500} cols={3} rows={3} gx={18} />
      <PalaceWindows x={946} y={500} cols={3} rows={3} gx={18} />
      <PalaceWindows x={726} y={412} cols={10} rows={1} />
      {[700, 760, 840, 900].map((x) => (
        <rect key={x} x={x - 5} y="473" width="10" height="9" fill="#f6c46a" opacity=".8" />
      ))}
      {/* domes and chhatris */}
      <g fill="#b2634a">
        <path d="M760 398c0-26 18-44 40-48 22 4 40 22 40 48z" />
        <path d="M798 350l2-14 2 14z" />
      </g>
      <MiniChhatri x={692} y={440} s={0.9} />
      <MiniChhatri x={908} y={440} s={0.9} />
      <MiniChhatri x={632} y={486} s={0.75} />
      <MiniChhatri x={968} y={486} s={0.75} />
      <MiniChhatri x={560} y={560} s={0.55} />
      <MiniChhatri x={1040} y={560} s={0.55} />
      {/* rim light from the setting sun */}
      <path d="M660 440v126M600 486v80M716 398v44" stroke="#f3b878" strokeWidth="2" opacity=".6" />
      {/* a pennant */}
      <path d="M800 336v-24" stroke="#5a1e25" strokeWidth="1.5" />
      <path className="sway" d="M800 312l16 4-16 5z" fill="#a4492f" style={{ transformOrigin: "0% 50%" }} />
    </svg>
  );
}

/** Mid dunes and the lamp-lit road leading to the gate. */
export function DesertRoad() {
  const lamps = [0.1, 0.2, 0.33, 0.5, 0.72, 0.98];
  return (
    <svg {...svgProps}>
      <defs>
        <radialGradient id="lamp-glow">
          <stop offset="0" stopColor="#ffe09a" stopOpacity=".8" />
          <stop offset="1" stopColor="#ffc86a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d="M0 760c200-60 420-40 600-25 100 8 160-14 200-23 60 8 180 33 350 18 170-15 300-30 450-10V1000H0z" fill="#c47f4c" />
      <path d="M0 790c240-40 420-20 560-4 80 10 140 0 240-10-140 30-360 40-520 30C190 800 90 810 0 830z" fill="#d6955a" opacity=".55" />
      <path d="M1600 780c-200-20-360 0-520 20-60 8-140 12-260 2 160 30 380 34 520 18 120-14 180-24 260-20z" fill="#d6955a" opacity=".5" />
      {/* the road */}
      <path d="M794 712h12l270 288H524z" fill="#e2b47c" />
      <path d="M794 712h12l270 288H524z" fill="none" stroke="#b97d4d" strokeWidth="2" opacity=".5" />
      <path d="M800 716V1000" stroke="#c99060" strokeWidth="3" strokeDasharray="10 26" opacity=".45" />
      {/* lamp posts lining the road */}
      {lamps.flatMap((t) =>
        [-1, 1].map((side) => {
          const x = 800 + side * (14 + 330 * t);
          const y = 712 + 288 * t;
          const s = 0.18 + 1.8 * t;
          return (
            <g key={`${t}-${side}`} transform={`translate(${x} ${y}) scale(${s})`}>
              <circle cx="0" cy="-62" r="20" fill="url(#lamp-glow)" />
              <rect x="-2" y="-50" width="4" height="50" fill="#4a2a1f" />
              <rect x="-6" y="-4" width="12" height="4" fill="#4a2a1f" />
              <path d="M-7 -50h14l-3 -6h-8z" fill="#7a4a2a" />
              <path className="flame" d="M0 -70c-4 6-4 10 0 14 4-4 4-8 0-14z" fill="#f7b544" />
            </g>
          );
        }),
      )}
    </svg>
  );
}

/** Near dunes, khejri trees and scrub framing the view. */
export function DesertForeground() {
  return (
    <svg {...svgProps}>
      <path d="M0 850c140-40 300-28 420 30 60 30 100 80 120 120H0z" fill="#8a4f33" />
      <path d="M1600 840c-150-34-300-20-420 36-70 32-110 84-130 124h550z" fill="#8a4f33" />
      <path d="M0 900c120-20 220-10 300 30-110-10-200 0-300 30z" fill="#a15d3a" opacity=".6" />
      {/* khejri tree, left */}
      <g fill="#3f2420">
        <path d="M170 860c4-40 2-80-8-118l8-2c10 36 14 76 10 120z" />
        <path d="M168 760c-30-10-60-30-70-50 24 14 50 26 76 34zM172 748c20-20 50-32 80-36-26 10-50 24-70 44z" />
        <path d="M60 712c30-30 90-46 140-40 50-8 120 6 140 34-30 6-60 0-80-6-30 14-80 16-110 8-40 10-70 8-90 4z" />
        <path d="M90 690c30-26 80-34 120-28 40-6 90 4 110 22-40 6-70 4-100-2-40 10-90 12-130 8z" opacity=".85" />
      </g>
      {/* khejri tree, right */}
      <g fill="#3f2420" transform="translate(1440 0) scale(-1 1) translate(-1440 0) translate(-60 -16)">
        <path d="M170 860c4-40 2-80-8-118l8-2c10 36 14 76 10 120z" />
        <path d="M168 760c-30-10-60-30-70-50 24 14 50 26 76 34zM172 748c20-20 50-32 80-36-26 10-50 24-70 44z" />
        <path d="M60 712c30-30 90-46 140-40 50-8 120 6 140 34-30 6-60 0-80-6-30 14-80 16-110 8-40 10-70 8-90 4z" />
      </g>
      {/* scrub */}
      {[
        [380, 905, 1],
        [470, 960, 1.4],
        [1180, 905, 1.1],
        [1090, 970, 1.5],
        [60, 960, 1.2],
      ].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`} stroke="#4b2a20" strokeWidth="2" strokeLinecap="round" fill="none">
          <path d="M0 0l-10-22M0 0l-2-26M0 0l8-20M0 0l16-12M0 0l-18-10" />
        </g>
      ))}
    </svg>
  );
}
