"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { GuestSide, Milestone } from "@/content/wedding";
import { img } from "@/content/images";
import { cuspedArchPath } from "@/lib/arch";
import { Ph } from "@/components/ornaments";
import ActionLink, { mapsUrl } from "@/components/ActionLink";

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

function Pillar({ side }: { side: "left" | "right" }) {
  return (
    <div className={`absolute top-0 hidden h-full w-6 lg:block ${side === "left" ? "left-[calc(50%-5.5rem)]" : "right-[calc(50%-5.5rem)]"}`} aria-hidden>
      <div className="mx-auto h-3 w-8 -translate-x-1 bg-sandstone" />
      <div className="mx-auto h-[calc(100%-1.5rem)] w-4 border-x border-gold/40 bg-sand-light jali-bg" />
      <div className="mx-auto h-3 w-8 -translate-x-1 bg-sandstone" />
    </div>
  );
}

function Room({ m, i, side }: { m: Milestone; i: number; side: GuestSide }) {
  const reduce = useReducedMotion();
  const im = img(m.image);
  const right = i % 2 === 1;
  return (
    <section id={m.key} className="relative scroll-mt-24 py-14 lg:py-20">
      <Pillar side="left" />
      <Pillar side="right" />
      {/* room marker on the runner */}
      <div className="absolute left-1/2 top-14 z-10 flex -translate-x-1/2 flex-col items-center lg:top-20" aria-hidden>
        <span className="flex size-12 rotate-45 items-center justify-center border border-gold bg-maroon">
          <span className="-rotate-45 font-display text-lg text-ivory">{ROMAN[i]}</span>
        </span>
      </div>

      <div className={`relative grid items-center gap-8 pt-16 lg:grid-cols-2 lg:gap-48 lg:pt-0`}>
        {/* the doorway into this room: carved leaves part as you arrive */}
        <div className={`relative mx-auto aspect-[4/3] w-full max-w-[520px] ${right ? "lg:order-2" : ""}`}>
          <div className="absolute inset-0 bg-sandstone" style={{ clipPath: "url(#clip-cusped-low)" }} />
          <div className="absolute inset-[8px] overflow-hidden bg-umber" style={{ clipPath: "url(#clip-cusped-low)" }}>
            <Image src={im.src} alt={im.alt} fill sizes="(max-width: 1024px) 90vw, 520px" className="object-cover" />
            {(["left", "right"] as const).map((leaf) => (
              <motion.div
                key={leaf}
                className={`absolute inset-y-0 w-1/2 bg-maroon ${leaf === "left" ? "left-0 origin-left" : "right-0 origin-right"}`}
                initial={reduce ? false : { scaleX: 1 }}
                whileInView={{ scaleX: 0 }}
                viewport={{ once: true, margin: "-25% 0px" }}
                transition={{ duration: 1.2, ease: [0.7, 0, 0.25, 1], delay: 0.15 }}
                style={reduce ? { scaleX: 0 } : undefined}
              >
                <div className="absolute inset-0 opacity-50 jali-bg" />
                <div className="absolute inset-[12%] border border-gold/50" />
              </motion.div>
            ))}
          </div>
          <svg viewBox="0 0 1 1" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 size-full" aria-hidden>
            <path d={cuspedArchPath(1, 1, 0.26, 4)} fill="none" stroke="var(--color-gold)" strokeWidth="1.25" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>

        <motion.div
          className={`text-center lg:text-left ${right ? "lg:text-right" : ""}`}
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20% 0px" }}
          transition={{ duration: 0.9, delay: 0.3 }}
        >
          <p className="eyebrow">Room {ROMAN[i]}</p>
          {m.hindi && <p className="mt-3 font-deva text-2xl text-terracotta">{m.hindi}</p>}
          <h2 className="mt-1 text-4xl uppercase tracking-[0.05em] sm:text-5xl">{m.title}</h2>
          <p className="mt-4 text-ink/80">{m.description}</p>
          <dl className={`mt-6 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-left text-[0.95rem] ${right ? "lg:ml-auto" : ""} mx-auto max-w-sm lg:mx-0`}>
            <dt className="eyebrow !text-[0.65rem] leading-7">Date</dt>
            <dd><Ph text={m.date} /></dd>
            {m.time && (
              <>
                <dt className="eyebrow !text-[0.65rem] leading-7">Time</dt>
                <dd><Ph text={m.time} /></dd>
              </>
            )}
            {m.venue && (
              <>
                <dt className="eyebrow !text-[0.65rem] leading-7">Venue</dt>
                <dd><Ph text={m.venue} /></dd>
              </>
            )}
            {m.dressCode && (
              <>
                <dt className="eyebrow !text-[0.65rem] leading-7">Attire</dt>
                <dd>{m.dressCode}</dd>
              </>
            )}
          </dl>
          {m.eventSlug && (
            <div className={`mt-6 flex flex-wrap justify-center gap-3 ${right ? "lg:justify-end" : "lg:justify-start"}`}>
              <ActionLink href={m.mapQuery ? mapsUrl(m.mapQuery) : "#"} value={m.mapQuery ?? null} external>
                Location
              </ActionLink>
              <Link
                href={`/${side}/schedule#${m.eventSlug}`}
                className="inline-flex items-center px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-maroon underline decoration-gold underline-offset-4 hover:text-terracotta"
              >
                Full details →
              </Link>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

export default function Corridor({ side, milestones }: { side: GuestSide; milestones: Milestone[] }) {
  return (
    <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
      {/* the carpet runner down the corridor */}
      <div className="absolute bottom-0 left-1/2 top-0 hidden w-14 -translate-x-1/2 bg-maroon/90 lg:block" aria-hidden>
        <div className="absolute inset-y-0 left-1 w-px bg-gold/70" />
        <div className="absolute inset-y-0 right-1 w-px bg-gold/70" />
        <div className="absolute inset-0 opacity-40 jali-bg" />
      </div>
      {milestones.map((m, i) => (
        <div key={m.key} className="relative">
          <div className="relative bg-ivory/0">
            <Room m={m} i={i} side={side} />
          </div>
        </div>
      ))}
    </div>
  );
}
