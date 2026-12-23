/**
 * Geometry for Rajput / Mughal arches.
 * Coordinates are in a w × h box, y pointing down.
 */

const f = (n: number) => +n.toFixed(4);

/** Points along a pointed (two-centred) arch from left springing to right springing. */
function pointedArchPoints(w: number, spring: number, steps: number) {
  // circle centred on the springing line, passing through (0, spring) and apex (w/2, 0)
  const c = (w * w) / 4 / w + (spring * spring) / w; // = (w²/4 + s²)/w
  const r = c;
  const start = Math.PI; // left springing
  const apexAngle = Math.atan2(-spring, w / 2 - c) + 2 * Math.PI; // in (π, 2π)
  const left: [number, number][] = [];
  for (let i = 0; i <= steps; i++) {
    const a = start + ((apexAngle - start) * i) / steps;
    left.push([c + r * Math.cos(a), spring + r * Math.sin(a)]);
  }
  const right = left
    .slice(0, -1)
    .reverse()
    .map(([x, y]) => [w - x, y] as [number, number]);
  return [...left, ...right];
}

/**
 * Multifoil (cusped) arch: the classic scalloped opening of a Rajasthani
 * palace arcade. `lobesPerSide` controls how many foils run up each side.
 */
export function cuspedArchPath(w = 1, h = 1, spring = 0.42, lobesPerSide = 4, flatness = 1.45) {
  const s = h * spring;
  const pts = pointedArchPoints(w, s, lobesPerSide);
  let d = `M0 ${f(h)} L0 ${f(s)}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const r = (Math.hypot(x1 - x0, y1 - y0) / 2) * flatness;
    d += ` A${f(r)} ${f(r)} 0 0 1 ${f(x1)} ${f(y1)}`;
  }
  d += ` L${f(w)} ${f(h)} Z`;
  return d;
}

/** Smooth pointed arch (for doors and windows). */
export function pointedArchPath(w = 1, h = 1, spring = 0.35) {
  const s = h * spring;
  const c = (w * w) / 4 / w + (s * s) / w;
  return `M0 ${f(h)} L0 ${f(s)} A${f(c)} ${f(c)} 0 0 1 ${f(w / 2)} 0 A${f(c)} ${f(c)} 0 0 1 ${f(w)} ${f(s)} L${f(w)} ${f(h)} Z`;
}

/** Ogee-topped jharokha opening: rectangle with an onion-curve crown. */
export function jharokhaPath(w = 1, h = 1, crown = 0.28) {
  const c = h * crown;
  return `M0 ${f(h)} L0 ${f(c)} C0 ${f(c * 0.45)} ${f(w * 0.3)} ${f(c * 0.55)} ${f(w * 0.42)} ${f(c * 0.25)} Q${f(w * 0.5)} 0 ${f(w * 0.58)} ${f(c * 0.25)} C${f(w * 0.7)} ${f(c * 0.55)} ${f(w)} ${f(c * 0.45)} ${f(w)} ${f(c)} L${f(w)} ${f(h)} Z`;
}
