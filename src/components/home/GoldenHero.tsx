import { couple, wedding } from "@/content/wedding";
import { shootSrc } from "@/content/shoots";
import Ambience from "./Ambience";
import Petals from "./Petals";

const INVOCATION = "॥ श्री गणेशाय नमः ॥";

/* specks of gold drifting up through the sky: [left, top, delay s, duration s, drift px, size px] */
const MOTES = [
  [8, 40, 0, 12, 14, 3], [17, 22, 4, 10, 20, 2], [26, 46, 7, 13, -10, 3], [34, 30, 2, 11, 16, 2],
  [43, 50, 9, 12, -18, 3], [52, 26, 5, 10, 12, 2], [61, 42, 1, 13, -14, 3], [69, 18, 8, 11, 18, 2],
  [77, 38, 3, 12, -12, 3], [86, 28, 6, 10, 10, 2], [93, 48, 10, 13, -16, 3], [12, 58, 11, 12, 8, 2],
] as const;

const at = (s: number) => ({ animationDelay: `${s}s` });

/**
 * The first thing guests see inside: Harshita and Rohit in each other’s arms at sunset.
 * On phones the photograph fills the screen and the names sit in its sky; on wide
 * screens the photo stands on the right and its pale sky melts into the page.
 * The photograph itself is never filtered — it only drifts gently closer, once.
 */
export default function GoldenHero() {
  const photo = shootSrc("shoot-golden-8");
  return (
    <section
      id="arrival"
      className="relative isolate flex min-h-[100svh] overflow-hidden bg-[linear-gradient(180deg,#fffdf9_0%,#fbf1e1_100%)]"
      aria-label="The invitation"
    >
      {/* the photograph. On phones it is shown at full width (so 150vw tall) towards the bottom.
          Their heads are 62vw down it, and the last two values keep them below the date.
          Its top edge fades into the page's sky */}
      <div className="absolute inset-x-0 top-[max(calc(100svh-150vw),calc(390px-62vw),calc(57svh-62vw))] -z-10 h-[150vw] short:max-lg:h-full overflow-hidden max-lg:[mask-image:linear-gradient(180deg,transparent_0%,#000_24%)] short:max-lg:left-[42%] short:max-lg:top-0 short:max-lg:[mask-image:linear-gradient(90deg,transparent_0%,#000_40%)] lg:inset-y-0 lg:left-auto lg:h-auto lg:w-[62%] lg:[mask-image:linear-gradient(90deg,transparent_0%,rgba(0,0,0,.55)_22%,#000_42%)]">
        {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized WebP copies with srcset (scripts/photos/shoots.mjs) */}
        <img
          src={photo.src}
          srcSet={photo.srcSet}
          sizes="(min-width: 1024px) 62vw, 100vw"
          width={photo.width}
          height={photo.height}
          alt={photo.alt}
          fetchPriority="high"
          decoding="async"
          draggable={false}
          className="drift size-full origin-[42%_70%] object-cover object-[50%_50%] short:max-lg:object-[50%_62%] lg:object-[50%_62%]"
        />
        {/* warmth in the sky behind the words (phones), shade under the field — never over their faces */}
        <div className="absolute inset-x-0 top-0 h-[34%] bg-linear-to-b from-[#fff8ec]/90 via-[#fff8ec]/45 to-transparent lg:hidden" />
      </div>
      <div className="absolute inset-x-0 bottom-0 -z-10 h-[24%] bg-linear-to-t from-umber/65 to-transparent short:max-lg:hidden lg:left-auto lg:w-[62%] lg:[mask-image:linear-gradient(90deg,transparent_0%,rgba(0,0,0,.55)_22%,#000_42%)]" />

      {/* gold specks in the sky */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-[5] h-[70%]" aria-hidden>
        {MOTES.map(([l, t, d, dur, dx, s]) => (
          <span
            key={`${l}-${t}`}
            className="mote absolute rounded-full bg-[#d9a94e] shadow-[0_0_6px_2px_rgba(232,183,90,.55)]"
            style={{ left: `${l}%`, top: `${t}%`, width: s, height: s, animationDelay: `${d}s`, animationDuration: `${dur}s`, ["--dx" as string]: `${dx}px` }}
          />
        ))}
      </div>
      <Petals />

      {/* the words */}
      <div className="relative mx-auto flex w-full max-w-[1400px] flex-col items-center px-5 pb-28 pt-[calc(var(--nav-h)+2.5svh)] text-center lg:mx-0 lg:w-[46%] lg:max-w-none lg:justify-center lg:self-stretch lg:px-12 lg:pb-16 xl:px-20 short:pb-16 short:max-lg:mx-0 short:max-lg:w-[56%] short:max-lg:px-3 short:max-lg:pb-6">
        <p className="rise font-deva text-[clamp(0.85rem,1.9svh,1.05rem)] text-terracotta" style={at(0.3)}>
          {INVOCATION}
        </p>
        <p className="rise mt-[1.2svh] font-deva text-[clamp(1.4rem,3.6svh,2.2rem)] leading-tight text-maroon/90" style={at(0.45)}>
          शुभ विवाह
        </p>
        <h1 className="mt-[1.4svh] font-display font-semibold leading-[0.92] text-maroon">
          <span className="rise block text-[clamp(2.7rem,min(15vw,9svh),7.6rem)] lg:text-[clamp(3.3rem,min(15vw,10.5svh),7.6rem)]" style={at(0.65)}>
            <span className="shine">{couple.bride.first}</span>
          </span>
          <span className="rise -my-[0.6svh] block font-script text-[clamp(2.6rem,min(11vw,8svh),5.2rem)] font-normal leading-none text-gold" style={at(0.85)}>
            <span aria-hidden>&amp;</span>
            <span className="sr-only">and</span>
          </span>
          <span className="rise block text-[clamp(2.7rem,min(15vw,9svh),7.6rem)] lg:text-[clamp(3.3rem,min(15vw,10.5svh),7.6rem)]" style={at(1.0)}>
            <span className="shine" style={{ animationDelay: "1.5s" }}>
              {couple.groom.first}
            </span>
          </span>
        </h1>
        <p className="rise mt-[2svh] font-display text-[clamp(1.1rem,2.6svh,1.5rem)] italic text-ink/85" style={at(1.25)}>
          are getting married
        </p>
        <div className="rise mt-[2svh] flex items-center gap-3 text-[clamp(0.72rem,1.6svh,0.85rem)] font-semibold uppercase tracking-[0.16em] text-maroon sm:tracking-[0.28em]" style={at(1.45)}>
          <span className="hidden h-px w-12 bg-gold sm:block" aria-hidden />
          <span>
            <span className="inline-block">{wedding.dateRange}</span> · <span className="inline-block">{wedding.city}</span>
          </span>
          <span className="hidden h-px w-12 bg-gold sm:block" aria-hidden />
        </div>

        {/* on phones and tablets it follows the date, in the open sky; on wide screens it sits at the foot of this column */}
        <a
          href="#invitation"
          className="rise short:max-lg:hidden mt-[1.8svh] flex w-fit items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-maroon lg:absolute lg:inset-x-0 lg:bottom-[max(1.25rem,3svh)] lg:mx-auto lg:mt-0 lg:flex-col lg:gap-1"
          style={at(2)}
        >
          Open the invitation
          <span className="text-base" style={{ animation: "cue 2s ease-in-out infinite" }} aria-hidden>
            ↓
          </span>
        </a>
      </div>

      {/* below lg it is a small icon in the bottom-left corner, clear of the two of them */}
      <Ambience className="absolute bottom-4 left-3 bg-umber/60 px-3 py-1.5 text-ivory max-lg:[&>span:last-child]:sr-only short:max-lg:left-auto short:max-lg:right-3 lg:bottom-5 lg:left-auto lg:right-4" />

      {/* light from the open door, lifting */}
      <div className="pointer-events-none absolute inset-0 z-20 bg-[#fffaf1]" style={{ animation: "veil 1.1s ease-out both" }} aria-hidden />
    </section>
  );
}
