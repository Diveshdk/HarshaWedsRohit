type SceneName = "desert-back" | "desert-palace" | "desert-road" | "desert-fore" | "gate-wall" | "courtyard";

/**
 * One pre-rendered layer of the palace (see scripts/render-scenes.mjs).
 * Portrait phones get a smaller crop of the same 1600×1000 picture.
 */
export default function Scene({ name, priority = false }: { name: SceneName; priority?: boolean }) {
  return (
    <picture>
      <source media="(max-aspect-ratio: 7/10)" srcSet={`/images/scenes/${name}-tall.webp`} />
      <img
        src={`/images/scenes/${name}.webp`}
        alt=""
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        draggable={false}
        className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
      />
    </picture>
  );
}
