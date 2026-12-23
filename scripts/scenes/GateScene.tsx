import { cuspedArchPath, pointedArchPath } from "@/lib/arch";

/* Scene 2 — the outer wall of the palace. The two doors, the plaque and the
   toran are real page elements placed over this (src/components/home/Entrance.tsx). */

function SmallJharokha({ x, y, w = 60, h = 70, lit = true }: { x: number; y: number; w?: number; h?: number; lit?: boolean }) {
  return (
    <g transform={`translate(${x - w / 2} ${y})`}>
      {/* chhajja canopy */}
      <path d={`M${-10} 0h${w + 20}l-8 -12h${-(w + 4)}z`} fill="#b97b4b" />
      <path d={`M${w / 2 - 14} -12c0-12 6-20 14-22 8 2 14 10 14 22z`} fill="#c58958" />
      <rect x="0" y="0" width={w} height={h} fill="#cf9764" />
      <path d={cuspedArchPath(w - 14, h - 16, 0.38, 3)} transform="translate(7 8)" fill={lit ? "#6b2a1e" : "#5a2a1e"} />
      <path d={cuspedArchPath(w - 14, h - 16, 0.38, 3)} transform="translate(7 8)" fill="url(#jali)" opacity=".9" />
      {/* brackets */}
      <path d={`M0 ${h}h${w}l-6 10h${-(w - 12)}z`} fill="#b97b4b" />
      {[8, w / 2, w - 8].map((bx) => (
        <path key={bx} d={`M${bx - 4} ${h + 10}h8l-4 12z`} fill="#a86a3e" />
      ))}
    </g>
  );
}

function Tower({ cx }: { cx: number }) {
  const x0 = cx - 90;
  return (
    <g>
      {/* octagonal bastion: side facets darker */}
      <rect x={x0} y="190" width="40" height="810" fill="#b67b4c" />
      <rect x={x0 + 140} y="190" width="40" height="810" fill="#b67b4c" />
      <rect x={x0 + 40} y="190" width="100" height="810" fill="url(#ashlar)" />
      {[260, 470, 700].map((y) => (
        <g key={y}>
          <rect x={x0 - 4} y={y} width="188" height="10" fill="#a8693c" />
          <rect x={x0 - 4} y={y + 10} width="188" height="3" fill="#8a5130" opacity=".6" />
        </g>
      ))}
      <SmallJharokha x={cx} y={330} w={56} h={64} />
      <SmallJharokha x={cx} y={540} w={56} h={64} />
      {/* crown: kangura parapet + chhatri */}
      <rect x={x0 - 8} y="176" width="196" height="16" fill="#a8693c" />
      {Array.from({ length: 8 }).map((_, i) => (
        <path key={i} d={`M${x0 - 6 + i * 24} 176v-12q11-12 22 0v12z`} fill="#c58958" />
      ))}
      <g transform={`translate(${cx} 150)`}>
        {[-46, -15, 15, 46].map((px) => (
          <rect key={px} x={px - 3} y="-56" width="6" height="56" fill="#a8693c" />
        ))}
        <rect x="-60" y="-64" width="120" height="10" fill="#b97b4b" />
        <path d="M-52 -64c0-40 24-66 52-70 28 4 52 30 52 70z" fill="#cf9764" />
        <path d="M-52 -64c0-40 24-66 52-70-14 10-26 36-26 70z" fill="#b97b4b" opacity=".6" />
        <path d="M0 -134v-22" stroke="#9c6a32" strokeWidth="3" />
        <circle cy="-158" r="4" fill="#b08a45" />
      </g>
    </g>
  );
}

export function GateWall() {
  return (
    <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" aria-hidden>
      <defs>
        <pattern id="ashlar" width="80" height="44" patternUnits="userSpaceOnUse">
          <rect width="80" height="44" fill="#d3a06c" />
          <path d="M0 21.5H80M0 43.5H80M40 0V22M0 22V44M80 22V44" stroke="#b9854f" strokeWidth="1" />
          <rect x="2" y="2" width="36" height="18" fill="#d8a874" opacity=".5" />
        </pattern>
        <pattern id="ashlar-light" width="80" height="44" patternUnits="userSpaceOnUse">
          <rect width="80" height="44" fill="#dcb07c" />
          <path d="M0 21.5H80M0 43.5H80M40 0V22M0 22V44M80 22V44" stroke="#c99a64" strokeWidth="1" />
        </pattern>
        <pattern id="jali" width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M5 0l5 5-5 5-5-5z" fill="none" stroke="#d6a26b" strokeWidth="1.4" />
        </pattern>
        <radialGradient id="gate-glow">
          <stop offset="0" stopColor="#ffe09a" stopOpacity=".85" />
          <stop offset=".4" stopColor="#ffc86a" stopOpacity=".3" />
          <stop offset="1" stopColor="#ffc86a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="gate-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a1c2e" />
          <stop offset="1" stopColor="#b5574a" />
        </linearGradient>
      </defs>
      <rect width="1600" height="300" fill="url(#gate-sky)" />
      {/* curtain walls */}
      <rect x="0" y="262" width="1600" height="738" fill="url(#ashlar)" />
      <rect x="0" y="250" width="1600" height="14" fill="#a8693c" />
      {Array.from({ length: 67 }).map((_, i) => (
        <path key={i} d={`M${i * 24} 250v-12q11-12 22 0v12z`} fill="#c58958" />
      ))}
      {[70, 1530].map((x) => (
        <g key={x}>
          <SmallJharokha x={x} y={420} w={64} h={74} />
          <path d={pointedArchPath(70, 110, 0.4)} transform={`translate(${x - 35} 760)`} fill="#7b3a26" />
          <circle cx={x} cy="845" r="30" fill="url(#gate-glow)" />
          <path d={`M${x} 838c-5 7-5 12 0 16 5-4 5-9 0-16z`} fill="#f7b544" />
          <path d={`M${x - 10} 856h20c-2 5-6 7-10 7s-8-2-10-7z`} fill="#a4492f" />
        </g>
      ))}
      <Tower cx={250} />
      <Tower cx={1350} />
      {/* pishtaq — the tall portal that holds both doors */}
      <rect x="380" y="150" width="840" height="850" fill="url(#ashlar-light)" />
      <rect x="383" y="153" width="834" height="860" fill="none" stroke="#a4492f" strokeWidth="6" />
      <rect x="396" y="166" width="808" height="860" fill="none" stroke="#b08a45" strokeWidth="2" />
      <rect x="376" y="138" width="848" height="14" fill="#a8693c" />
      {Array.from({ length: 35 }).map((_, i) => (
        <path key={i} d={`M${380 + i * 24} 138v-12q11-12 22 0v12z`} fill="#c58958" />
      ))}
      {[470, 635, 800, 965, 1130].map((x) => (
        <SmallJharokha key={x} x={x} y={196} w={x === 800 ? 70 : 56} h={60} />
      ))}
      {/* painted frieze */}
      <rect x="399" y="292" width="802" height="18" fill="#a4492f" />
      {Array.from({ length: 39 }).map((_, i) => (
        <circle key={i} cx={410 + i * 20.5} cy="301" r="4" fill="#ead6b4" />
      ))}
    </svg>
  );
}
