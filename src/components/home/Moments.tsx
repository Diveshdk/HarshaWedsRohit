import Link from "next/link";
import { photoSrc } from "@/content/couple";
import { shootSrc } from "@/content/shoots";
import type { GuestSide } from "@/content/wedding";
import { Divider } from "../ornaments";
import Reveal from "../Reveal";

/* one photo from each outfit: [photo, caption, tilt, how the photo sits in its square, nudge on wide screens] */
const SHOTS: [ReturnType<typeof photoSrc> | ReturnType<typeof shootSrc>, string, number, string, string][] = [
  [shootSrc("shoot-golden-3"), "Swept away", -5, "50% 62%", "md:translate-y-6"],
  [shootSrc("shoot-lake-14"), "Petals & laughter", 3.5, "50% 12%", "md:-translate-y-4"],
  [shootSrc("shoot-sea-17"), "Can’t stop smiling", -2.5, "50% 85%", "md:translate-y-10"],
  [photoSrc("piggyback"), "Partners in everything", 4.5, "50% 35%", "md:-translate-y-2"],
];

/** Polaroids of Harshita and Rohit, taped to the page. Swipe through them on a phone. */
export default function Moments({ side }: { side: GuestSide }) {
  return (
    <section className="relative overflow-hidden bg-ivory-deep py-20 sm:py-28" aria-labelledby="moments-title">
      <div className="pointer-events-none absolute inset-0 opacity-40 jali-bg" />
      <Reveal className="relative px-5 text-center">
        <p className="font-deva text-2xl text-terracotta">पल</p>
        <h2 id="moments-title" className="mt-1 text-5xl uppercase tracking-[0.08em] sm:text-6xl">
          Moments
        </h2>
        <p className="mt-2 font-script text-3xl text-gold sm:text-4xl">before forever</p>
        <Divider className="mt-6" />
      </Reveal>

      <ul
        className="relative mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto px-[14vw] pb-10 pt-6 [scrollbar-width:none] md:mx-auto md:max-w-6xl md:snap-none md:justify-center md:gap-0 md:overflow-visible md:px-8 [&::-webkit-scrollbar]:hidden"
        aria-label="Photos of Harshita and Rohit"
      >
        {SHOTS.map(([p, caption, tilt, pos, nudge], i) => {
          return (
            <li key={p.src} className={`w-[72vw] max-w-[300px] shrink-0 snap-center md:-mx-3 md:w-[25%] md:max-w-none md:shrink ${nudge} hover:z-10 focus-within:z-10`}>
              <div className="bob" style={{ animationDelay: `${i * -1.7}s`, animationDuration: `${6.5 + i}s` }}>
                <figure
                  className="group relative bg-[#fffdf8] p-3 pb-14 shadow-[0_18px_40px_-18px_rgba(48,32,24,.55),0_2px_6px_rgba(48,32,24,.12)] transition-transform duration-500 ease-out hover:!rotate-0 hover:scale-[1.06] sm:p-3.5 sm:pb-16"
                  style={{ rotate: `${tilt}deg` }}
                >
                  {/* washi tape */}
                  <span
                    className="absolute -top-3 left-1/2 h-7 w-24 -translate-x-1/2 bg-[#e8cf98]/75 shadow-sm"
                    style={{ rotate: `${-tilt * 1.4}deg` }}
                    aria-hidden
                  />
                  <div className="aspect-[4/5] overflow-hidden bg-umber">
                    {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized WebP copies with srcset (scripts/photos/build.mjs) */}
                    <img
                      src={p.srcSet.split(", ")[0].split(" ")[0]}
                      srcSet={p.srcSet}
                      sizes="(min-width: 768px) 25vw, 72vw"
                      width={p.width}
                      height={p.height}
                      alt={p.alt}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      className="size-full object-cover"
                      style={{ objectPosition: pos }}
                    />
                  </div>
                  <figcaption className="absolute inset-x-0 bottom-3 text-center font-script text-[1.65rem] leading-none text-ink/85 sm:bottom-4 sm:text-3xl">
                    {caption}
                  </figcaption>
                </figure>
              </div>
            </li>
          );
        })}
      </ul>

      <p className="relative mt-2 text-center text-xs uppercase tracking-[0.25em] text-ink/50 md:hidden" aria-hidden>
        ← swipe →
      </p>
      <div className="relative mt-8 text-center">
        <Link
          href={`/${side}/gallery`}
          className="inline-block border border-maroon px-6 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-maroon transition-colors hover:bg-maroon hover:text-ivory"
        >
          See all photos
        </Link>
      </div>
    </section>
  );
}
