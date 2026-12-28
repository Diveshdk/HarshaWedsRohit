import Image from "next/image";
import Link from "next/link";
import { rooms } from "@/content/routes";
import { hasRsvp, type GuestSide } from "@/content/wedding";
import { img } from "@/content/images";
import { cuspedArchPath } from "@/lib/arch";
import { Divider, Lock, Lotus, Toran } from "../ornaments";
import Reveal from "../Reveal";

/** A palace doorway: carved leaves stand ajar and swing open on hover/focus. */
function Doorway({ room, index, side: guest }: { room: (typeof rooms)[number]; index: number; side: GuestSide }) {
  const im = room.image ? img(room.image) : null;
  const locked = room.locked;
  // a locked door is not a link, and its leaves stay shut
  const Frame = locked ? "div" : Link;
  return (
    <Reveal delay={(index % 4) * 0.08}>
      <Frame href={`/${guest}${room.href}`} aria-disabled={locked || undefined} className={`group block text-center outline-none ${locked ? "cursor-not-allowed" : ""}`}>
        <div className="relative mx-auto aspect-[3/4.2] w-full max-w-[260px]">
          {/* stone surround */}
          <div className="absolute inset-0 bg-sandstone" style={{ clipPath: "url(#clip-cusped)" }} />
          <div
            className="absolute inset-[8px] overflow-hidden bg-umber"
            style={{ clipPath: "url(#clip-cusped)" }}
          >
            {im && (
              <Image
                src={im.src}
                alt=""
                fill
                sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 240px"
                className={`object-cover transition-transform duration-[1.2s] ease-out ${locked ? "" : "group-hover:scale-105"}`}
                style={{ objectPosition: im.focus }}
              />
            )}
            <div className="absolute inset-0 bg-umber/25 transition-opacity duration-700 group-hover:opacity-0" />
            {(["left", "right"] as const).map((side) => (
              <div
                key={side}
                className={`absolute inset-y-0 w-1/2 bg-maroon transition-[scale] duration-[900ms] ease-[cubic-bezier(.6,0,.2,1)] ${
                  side === "left" ? "left-0 origin-left" : "right-0 origin-right"
                } ${locked ? "" : "scale-x-[.5] group-hover:scale-x-[.08] group-focus-visible:scale-x-[.08]"}`}
              >
                <div className="absolute inset-0 opacity-50 jali-bg" />
                <div className="absolute inset-x-[14%] bottom-[8%] top-[34%] border border-gold/60" />
                <div className="absolute inset-x-[14%] top-[12%] h-[18%] border border-gold/60" />
                <span className={`absolute top-1/2 size-2 rounded-full bg-gold ${side === "left" ? "right-2" : "left-2"}`} />
              </div>
            ))}
            {locked && (
              <span className="absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold bg-ivory text-maroon">
                <Lock className="size-7" />
              </span>
            )}
          </div>
          <svg viewBox="0 0 1 1" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 size-full" aria-hidden>
            <path d={cuspedArchPath(1, 1, 0.36, 4)} fill="none" stroke="var(--color-gold)" strokeWidth="1.25" vectorEffect="non-scaling-stroke" />
          </svg>
          {/* threshold */}
          <div className="absolute -bottom-2 left-[-6%] right-[-6%] h-2 bg-[#c49a68]" aria-hidden />
        </div>
        <div className="mt-6">
          <div className="font-deva text-base text-terracotta">{room.hindi}</div>
          <div className="mt-0.5 font-display text-2xl font-semibold uppercase tracking-[0.08em] text-maroon transition-colors group-hover:text-terracotta">
            {room.label}
          </div>
          <div className="mt-1 text-sm text-ink/65">{locked ? "Locked" : room.line}</div>
        </div>
      </Frame>
    </Reveal>
  );
}

export default function PalaceDoors({ side }: { side: GuestSide }) {
  const rsvp = hasRsvp(side);
  return (
    <section id="palace" className="relative scroll-mt-0 overflow-hidden bg-ivory-deep pb-12 pt-[calc(var(--nav-h)+2rem)]">
      <div className="pointer-events-none absolute inset-0 opacity-60 jali-bg" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="text-center">
          <p className="eyebrow">You have arrived</p>
          <p className="mt-3 font-deva text-3xl text-terracotta">महल</p>
          <h2 className="mt-1 text-5xl uppercase tracking-[0.08em] sm:text-6xl">The Palace</h2>
          <Divider className="mt-6" />
          <p className="mx-auto mt-6 max-w-xl text-ink/75">
            Every room holds a part of the celebration. Step through any open door — the schedule, the families, and everything
            you need for your journey to the wedding.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-2 gap-x-5 gap-y-14 sm:gap-x-8 lg:grid-cols-4">
          {rooms.map((r, i) => (
            <Doorway key={r.href} room={r} index={i} side={side} />
          ))}
        </div>

        {/* the grand door: RSVP for the bride’s side, a welcome for the groom’s */}
        <Reveal className="mt-24">
          <div className="relative mx-auto max-w-2xl">
            <Toran className="absolute inset-x-6 -top-6 z-10 h-14 w-[calc(100%-3rem)]" count={13} />
            <div className="relative bg-maroon px-6 pb-12 pt-20 text-center text-ivory sm:px-12" style={{ clipPath: "url(#clip-cusped-low)" }}>
              <div className="pointer-events-none absolute inset-0 opacity-40 jali-bg" />
              <svg viewBox="0 0 1 1" preserveAspectRatio="none" className="pointer-events-none absolute inset-3 size-[calc(100%-1.5rem)]" aria-hidden>
                <path d={cuspedArchPath(1, 1, 0.26, 4)} fill="none" stroke="var(--color-gold)" strokeOpacity=".7" strokeWidth="1" vectorEffect="non-scaling-stroke" />
              </svg>
              <Lotus className="relative mx-auto h-6 w-10 text-gold-soft" />
              <p className="relative mt-4 font-deva text-2xl text-gold-soft">{rsvp ? "निमंत्रण" : "स्वागतम्"}</p>
              <h2 className="relative mt-1 text-4xl text-ivory sm:text-5xl">{rsvp ? "Will you join us?" : "We await your blessings"}</h2>
              <p className="relative mx-auto mt-4 max-w-md text-ivory/75">
                Your presence is the blessing we hope for most.{rsvp && " Please let us know which celebrations you will attend."}
              </p>
              <Link
                href={`/${side}${rsvp ? "/rsvp" : "/schedule"}`}
                className="relative mt-8 inline-block border border-gold bg-ivory px-8 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-maroon transition-colors hover:bg-gold-soft"
              >
                {rsvp ? "RSVP" : "See the schedule"}
              </Link>
              <div className="relative mt-8 flex justify-center gap-6 text-xs uppercase tracking-[0.25em] text-ivory/70">
                <Link href={`/${side}/faq`} className="hover:text-ivory">
                  Questions
                </Link>
                <span className="text-gold">◆</span>
                <Link href={`/${side}/contact`} className="hover:text-ivory">
                  Contact
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
