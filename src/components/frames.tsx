import Image from "next/image";
import type { ReactNode } from "react";
import { img, type ImageKey } from "@/content/images";
import { cuspedArchPath, jharokhaPath } from "@/lib/arch";
import { Chhatri } from "./ornaments";

type Shape = "cusped" | "cusped-low" | "pointed" | "jharokha";

const outline: Record<Shape, string> = {
  cusped: cuspedArchPath(1, 1, 0.36, 4),
  "cusped-low": cuspedArchPath(1, 1, 0.26, 4),
  pointed: "",
  jharokha: jharokhaPath(1, 1, 0.26),
};

/**
 * A photograph set into a carved sandstone arch.
 * "Arch = section container, Jharokha = photo frame."
 */
export function ArchPhoto({
  image,
  shape = "cusped",
  className = "",
  sizes = "(max-width: 768px) 90vw, 40vw",
  priority,
  stone = true,
  children,
}: {
  image: ImageKey;
  shape?: Shape;
  className?: string;
  sizes?: string;
  priority?: boolean;
  stone?: boolean;
  children?: ReactNode;
}) {
  const im = img(image);
  const clip = `url(#clip-${shape})`;
  return (
    <figure className={`relative ${className}`}>
      <div
        className={stone ? "absolute inset-0 bg-sandstone" : "hidden"}
        style={{ clipPath: clip }}
        aria-hidden
      />
      <div className={`absolute ${stone ? "inset-[7px] sm:inset-[9px]" : "inset-0"}`} style={{ clipPath: clip }}>
        <Image
          src={im.src}
          alt={im.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
          style={{ objectPosition: im.focus }}
          title={im.credit ? `Placeholder photo: ${im.credit.artist} (${im.credit.license})` : undefined}
        />
        {children}
      </div>
      {outline[shape] && (
        <svg viewBox="0 0 1 1" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 size-full" aria-hidden>
          <path d={outline[shape]} fill="none" stroke="var(--color-gold)" strokeWidth="1.25" vectorEffect="non-scaling-stroke" />
        </svg>
      )}
    </figure>
  );
}

/**
 * A jharokha — projecting balcony window with a chhajja (canopy)
 * above and carved brackets below. Used for gallery photographs.
 */
export function JharokhaFrame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative pt-7 pb-5 ${className}`}>
      {/* canopy with three small chhatris */}
      <div className="absolute inset-x-0 top-0 flex h-7 items-end justify-center text-sandstone" aria-hidden>
        <Chhatri className="absolute -top-3 left-1/2 h-8 w-8 -translate-x-1/2 text-gold/80" />
        <div className="h-3 w-full bg-sandstone [clip-path:polygon(4%_0,96%_0,100%_100%,0_100%)]" />
      </div>
      <div className="relative bg-sand-light p-[6px] shadow-[0_1px_0_#b08a45]">
        <div className="relative overflow-hidden" style={{ clipPath: "url(#clip-jharokha)" }}>
          {children}
        </div>
        <svg viewBox="0 0 1 1" preserveAspectRatio="none" className="pointer-events-none absolute inset-[6px] size-[calc(100%-12px)]" aria-hidden>
          <path d={jharokhaPath(1, 1, 0.26)} fill="none" stroke="var(--color-gold)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
      {/* sill and brackets */}
      <div className="absolute inset-x-[-4px] bottom-3 h-2 bg-sandstone" aria-hidden />
      <div className="absolute inset-x-6 bottom-0 flex justify-between" aria-hidden>
        {[0, 1, 2].map((i) => (
          <span key={i} className="block h-3 w-4 bg-sandstone [clip-path:polygon(0_0,100%_0,60%_100%,40%_100%)]" />
        ))}
      </div>
    </div>
  );
}

/** Royal portrait frame — oval cartouche in a carved surround. */
export function PortraitFrame({ name, relation, initial }: { name: ReactNode; relation: string; initial: string }) {
  return (
    <figure className="flex flex-col items-center text-center">
      <div className="relative aspect-[4/5] w-full max-w-[200px]">
        <div className="absolute inset-0 bg-sandstone" style={{ clipPath: "url(#clip-cusped)" }} />
        <div className="absolute inset-[7px] bg-maroon jali-bg" style={{ clipPath: "url(#clip-cusped)" }} />
        <div className="absolute inset-[18%_16%_10%] flex items-center justify-center rounded-[50%] border border-gold/70 bg-ivory-deep">
          <span className="font-display text-5xl font-semibold text-maroon/80 sm:text-6xl" aria-hidden>
            {initial}
          </span>
        </div>
      </div>
      <figcaption className="mt-4">
        <div className="font-display text-xl font-semibold leading-tight text-maroon">{name}</div>
        <div className="eyebrow mt-1 !tracking-[0.2em] !text-[0.65rem]">{relation}</div>
      </figcaption>
    </figure>
  );
}
