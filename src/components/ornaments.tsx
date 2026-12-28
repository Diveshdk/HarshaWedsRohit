import { Fragment, type CSSProperties, type ReactNode } from "react";
import { cuspedArchPath, jharokhaPath, pointedArchPath } from "@/lib/arch";

/* ------------------------------------------------------------------
   Shared clip paths (objectBoundingBox) — rendered once in the layout.
   Usage:  style={{ clipPath: "url(#clip-cusped)" }}
   ------------------------------------------------------------------ */
export function ArchDefs() {
  return (
    <svg width="0" height="0" aria-hidden className="absolute">
      <defs>
        <clipPath id="clip-cusped" clipPathUnits="objectBoundingBox">
          <path d={cuspedArchPath(1, 1, 0.36, 4)} />
        </clipPath>
        <clipPath id="clip-cusped-low" clipPathUnits="objectBoundingBox">
          <path d={cuspedArchPath(1, 1, 0.26, 4)} />
        </clipPath>
        <clipPath id="clip-pointed" clipPathUnits="objectBoundingBox">
          <path d={pointedArchPath(1, 1, 0.3)} />
        </clipPath>
        <clipPath id="clip-jharokha" clipPathUnits="objectBoundingBox">
          <path d={jharokhaPath(1, 1, 0.26)} />
        </clipPath>
      </defs>
    </svg>
  );
}

/* ------------------------------------------------------------------
   Placeholder-aware text: anything in [BRACKETS] is shown as a
   dashed "to be confirmed" chip so the families can spot it.
   ------------------------------------------------------------------ */
export function Ph({ text, className }: { text: string; className?: string }) {
  const parts = text.split(/(\[[^\]]+\])/g);
  return (
    <span className={className}>
      {parts.map((p, i) =>
        /^\[[^\]]+\]$/.test(p) ? (
          <span key={i} className="placeholder-chip" title="To be confirmed">
            {p}
          </span>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </span>
  );
}

/* ------------------------------------------------------------------
   Lotus — used as the centre jewel of dividers and the favicon motif
   ------------------------------------------------------------------ */
export function Lotus({ className, color = "currentColor" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 64 40" className={className} aria-hidden fill="none" stroke={color} strokeWidth="1.4">
      <path d="M32 4c-6 8-6 20 0 30 6-10 6-22 0-30z" />
      <path d="M32 34c-4-10-12-17-21-19 1 10 9 18 21 19z" />
      <path d="M32 34c4-10 12-17 21-19-1 10-9 18-21 19z" />
      <path d="M32 34C26 28 15 25 4 27c5 6 16 9 28 7z" />
      <path d="M32 34c6-6 17-9 28-7-5 6-16 9-28 7z" />
      <path d="M14 37h36" strokeLinecap="round" />
    </svg>
  );
}

export function Divider({ className = "", tone = "gold" }: { className?: string; tone?: "gold" | "ivory" | "maroon" }) {
  const c = tone === "ivory" ? "text-ivory/70" : tone === "maroon" ? "text-maroon/70" : "text-gold";
  return (
    <div className={`flex items-center justify-center gap-3 ${c} ${className}`} aria-hidden>
      <span className="h-px w-12 bg-current opacity-60 sm:w-20" />
      <span className="size-1.5 rotate-45 border border-current" />
      <Lotus className="h-5 w-8" />
      <span className="size-1.5 rotate-45 border border-current" />
      <span className="h-px w-12 bg-current opacity-60 sm:w-20" />
    </div>
  );
}

/* ------------------------------------------------------------------
   Diya — clay lamp with a living flame
   ------------------------------------------------------------------ */
export function Diya({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 40 40" className={className} style={style} aria-hidden>
      <ellipse cx="20" cy="22" rx="10" ry="9" fill="#f6c25b" opacity=".18" />
      <path className="flame" d="M20 8c-3 5-4 8-2 11 1 1.4 3 1.4 4 0 2-3 1-6-2-11z" fill="#f2a93b" />
      <path className="flame" d="M20 12c-1.4 3-1.8 4.6-.8 6.2.5.7 1.1.7 1.6 0 1-1.6.6-3.2-.8-6.2z" fill="#fff1c4" />
      <path d="M6 24c3 7 25 7 28 0-4 1-9 1.6-14 1.6S10 25 6 24z" fill="#a4492f" />
      <path d="M6 24c4 1 9 1.6 14 1.6S30 25 34 24c1 0 1.8-.6 2.2-1.3-1.6.2-3 .2-4.4.4H8.2C6.8 23 5.4 23 3.8 22.7 4.2 23.4 5 24 6 24z" fill="#7a2f22" />
      <path d="M9 27.5c5 2 17 2 22 0" stroke="#d8b27c" strokeWidth=".8" fill="none" />
    </svg>
  );
}

/* ------------------------------------------------------------------
   Toran — mango leaves and marigolds strung across a doorway
   ------------------------------------------------------------------ */
export function Toran({ className, count = 13 }: { className?: string; count?: number }) {
  const w = 1000;
  const step = w / count;
  return (
    <svg viewBox={`0 0 ${w} 120`} preserveAspectRatio="none" className={className} aria-hidden>
      <path d={`M0 10 Q${w / 2} 34 ${w} 10`} stroke="#7a5a2a" strokeWidth="2" fill="none" />
      {Array.from({ length: count }).map((_, i) => {
        const x = step * (i + 0.5);
        const t = (x / w) * 2 - 1;
        const y = 10 + 24 * (1 - t * t);
        const leaf = i % 2 === 0;
        return (
          <g key={i}>
            <line x1={x} y1={y} x2={x} y2={y + (leaf ? 8 : 28)} stroke="#7a5a2a" strokeWidth="1" />
            {leaf ? (
              <path d={`M${x} ${y + 6}c-9 14-9 34 0 52 9-18 9-38 0-52z`} fill="#4e6b2c" stroke="#3a521f" strokeWidth="1" />
            ) : (
              <>
                <circle cx={x} cy={y + 34} r="9" fill="#e0912f" />
                <circle cx={x} cy={y + 34} r="5" fill="#c86f1f" />
                <circle cx={x} cy={y + 52} r="7" fill="#e7a53a" />
                <circle cx={x} cy={y + 52} r="3.5" fill="#c86f1f" />
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
}

/* Small corner flourish for printed-card frames */
export function Corner({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 60" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="1.2">
      <path d="M2 58V20C2 10 10 2 20 2h38" />
      <path d="M8 58V24c0-9 7-16 16-16h34" opacity=".6" />
      <path d="M20 20c6-8 16-6 16 2 0 6-8 8-10 3" />
      <circle cx="14" cy="14" r="3" />
    </svg>
  );
}

/* A printed-card frame with four corner flourishes */
export function CardFrame({ children, className = "", tone = "gold" }: { children: ReactNode; className?: string; tone?: "gold" | "maroon" }) {
  const c = tone === "maroon" ? "text-maroon/50" : "text-gold";
  return (
    <div className={`relative ${className}`}>
      <div className={`pointer-events-none absolute inset-2 border border-current ${c} opacity-70`} />
      <Corner className={`pointer-events-none absolute left-0 top-0 size-10 ${c}`} />
      <Corner className={`pointer-events-none absolute right-0 top-0 size-10 -scale-x-100 ${c}`} />
      <Corner className={`pointer-events-none absolute bottom-0 left-0 size-10 -scale-y-100 ${c}`} />
      <Corner className={`pointer-events-none absolute bottom-0 right-0 size-10 -scale-100 ${c}`} />
      {children}
    </div>
  );
}

/* Chhatri — the domed pavilion that crowns Rajasthani rooftops */
export function Chhatri({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 90" className={className} aria-hidden fill="currentColor">
      <path d="M40 2l2 8h-4z" />
      <circle cx="40" cy="12" r="2.4" />
      <path d="M40 14c-14 0-24 10-24 22h48c0-12-10-22-24-22z" />
      <path d="M10 36h60v4H10z" />
      <path d="M8 40h64l-6 6H14z" opacity=".85" />
      <path d="M16 46h4v34h-4zM38 46h4v34h-4zM60 46h4v34h-4z" />
      <path d="M12 80h56v4H12zM8 84h64v4H8z" />
    </svg>
  );
}

export function Lock({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <rect x="3" y="7" width="10" height="7" rx="1.5" />
      <path d="M5 7V5a3 3 0 0 1 6 0v2" />
    </svg>
  );
}
