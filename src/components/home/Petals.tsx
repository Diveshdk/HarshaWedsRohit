/* Marigold and rose petals. Plain CSS transforms, so they run off the main thread. */
const PETALS = [
  ["6%", 13, -2, "#e0912f"], ["15%", 16, -9, "#c2346f"], ["24%", 12, -5, "#f0b443"], ["35%", 18, -14, "#d9622b"],
  ["47%", 14, -7, "#e0912f"], ["58%", 17, -1, "#f3d9c4"], ["67%", 13, -11, "#c2346f"], ["76%", 15, -4, "#f0b443"],
  ["86%", 19, -16, "#e0912f"], ["94%", 14, -8, "#d9622b"],
] as const;

export default function Petals() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 h-[100svh] overflow-hidden" aria-hidden>
      {PETALS.map(([left, dur, delay, color], i) => (
        <span
          key={left}
          className="petal absolute -top-4 h-2 w-3.5 rounded-[60%_40%_60%_40%]"
          style={{ left, background: color, animationDuration: `${dur}s`, animationDelay: `${delay}s`, ["--dx" as string]: `${(i % 2 ? -1 : 1) * (30 + i * 4)}px` }}
        />
      ))}
    </div>
  );
}
