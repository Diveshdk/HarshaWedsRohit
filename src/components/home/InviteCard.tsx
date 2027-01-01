"use client";

import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { couple, hasRsvp, venueFor, wedding, type GuestSide } from "@/content/wedding";
import { shootSrc } from "@/content/shoots";
import { cuspedArchPath } from "@/lib/arch";
import { Divider, Ph, Toran } from "../ornaments";
import Reveal from "../Reveal";

/** The formal invitation, with Harshita and Rohit looking out of a palace window. */
export default function InviteCard({ side }: { side: GuestSide }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // the photo slides slightly inside its arch as the page moves (only a little: his hair is close to the top edge)
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["0%", "-3%"]);
  const photo = shootSrc("shoot-lake-15");
  const rsvp = hasRsvp(side);
  const venue = venueFor(side);

  return (
    <section ref={ref} id="invitation" className="relative scroll-mt-[var(--nav-h)] overflow-hidden bg-ivory py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 opacity-50 jali-bg" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        {/* the window */}
        <Reveal className="mx-auto w-full max-w-[420px]">
          <div className="relative">
            <Toran className="absolute -top-5 left-[-6%] z-10 h-12 w-[112%]" count={11} />
            <div className="relative aspect-[4/5.6] w-full">
              <div className="absolute inset-0 bg-sandstone" style={{ clipPath: "url(#clip-cusped)" }} />
              <div className="absolute inset-[10px] overflow-hidden bg-umber" style={{ clipPath: "url(#clip-cusped)" }}>
                <motion.img
                  src={photo.src}
                  srcSet={photo.srcSet}
                  sizes="(min-width: 1024px) 420px, 90vw"
                  width={photo.width}
                  height={photo.height}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  style={{ y }}
                  className="absolute inset-x-0 top-0 h-[104%] w-full object-cover object-[50%_0%] will-change-transform"
                />
              </div>
              <svg viewBox="0 0 1 1" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 size-full" aria-hidden>
                <path d={cuspedArchPath(1, 1, 0.36, 4)} fill="none" stroke="var(--color-gold)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
              </svg>
              <div className="absolute -bottom-2.5 left-[-7%] right-[-7%] h-2.5 bg-[#c49a68]" aria-hidden />
            </div>
          </div>
        </Reveal>

        {/* the card */}
        <Reveal delay={0.1}>
          <div className="relative bg-ivory-deep/60 px-6 py-12 text-center sm:px-12" style={{ backgroundImage: "var(--grain)" }}>
            <div className="pointer-events-none absolute inset-2 border border-gold/70" />
            <div className="pointer-events-none absolute inset-3.5 border border-maroon/20" />
            <p className="font-deva text-lg text-terracotta">निमंत्रण</p>
            <p className="eyebrow mt-2">You are cordially invited</p>
            <Divider className="my-6" />
            <h2 className="font-display text-[clamp(2rem,5vw,3rem)] font-semibold leading-tight text-maroon">
              <span className="block">{couple.bride.full}</span>
              <span className="mt-1 block font-body text-sm font-normal text-ink/70">{couple.bride.parents}</span>
              <span className="my-2 block font-script text-4xl font-normal leading-none text-gold">
                <span aria-hidden>weds</span>
                <span className="sr-only">and</span>
              </span>
              <span className="block">{couple.groom.full}</span>
              <span className="mt-1 block font-body text-sm font-normal text-ink/70">{couple.groom.parents}</span>
            </h2>
            <p className="mt-7 font-display text-xl italic text-ink/85">
              Two families. Two traditions.
              <br />
              One beautiful beginning.
            </p>
            <div className="mt-7 text-sm font-semibold uppercase tracking-[0.22em] text-maroon/85">
              <Ph text={wedding.date} className="block" />
              <Ph text={`${venue.name}, ${wedding.city}`} className="mt-1 block" />
            </div>
            <p className="mx-auto mt-6 max-w-sm text-ink/75">“{wedding.invitationLine}”</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href={`/${side}/schedule`}
                className="border border-maroon px-5 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-maroon transition-colors hover:bg-maroon hover:text-ivory"
              >
                See the schedule
              </Link>
              {rsvp && (
                <Link
                  href={`/${side}/rsvp`}
                  className="bg-maroon px-5 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-ivory transition-colors hover:bg-maroon-deep"
                >
                  RSVP
                </Link>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
