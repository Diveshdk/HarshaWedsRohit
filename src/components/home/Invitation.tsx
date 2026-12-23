"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { couple, venue, wedding } from "@/content/wedding";
import { Divider, Ph } from "../ornaments";
import { arrival } from "@/lib/arrival";

/* Traditional invitations open with an invocation; change or remove it here. */
const INVOCATION = "॥ श्री गणेशाय नमः ॥";

function Rod() {
  return (
    <div className={`relative z-10 mx-[-14px] h-4 sm:h-5`} aria-hidden>
      <div className="absolute inset-x-3 inset-y-0 rounded-full bg-[#5b2a1a] shadow-[inset_0_-3px_0_#3e1a0f,inset_0_2px_0_#8a4a2a]" />
      {[0, 1].map((i) => (
        <span
          key={i}
          className={`absolute top-1/2 size-5 -translate-y-1/2 rotate-45 border border-[#7a5a24] bg-gold sm:size-6 ${i ? "right-0" : "left-0"}`}
        />
      ))}
    </div>
  );
}

function Parents({ text }: { text: string }) {
  return (
    <span className="mt-[0.5svh] block font-body text-[clamp(0.74rem,1.7svh,0.9rem)] font-normal leading-snug text-ink/75">{text}</span>
  );
}

export default function Invitation() {
  const reduce = useReducedMotion();
  // unrolls once, straight after walking through the door; open on every reload
  const [unroll] = useState(() => arrival.throughDoor);
  useEffect(() => {
    arrival.throughDoor = false;
  }, []);

  return (
    <div className="relative w-[min(540px,100%)]">
      <Rod />
      <motion.div
        className="overflow-hidden"
        initial={unroll && !reduce ? { height: 0 } : false}
        animate={{ height: "auto" }}
        transition={{ duration: 0.9, delay: 0.15, ease: [0.65, 0, 0.35, 1] }}
      >
        <div
          className="relative bg-ivory px-6 py-[clamp(1rem,3.4svh,2.4rem)] text-center sm:px-10"
          style={{ backgroundImage: "var(--grain)" }}
        >
          <div className="pointer-events-none absolute inset-2 border border-gold/70" />
          <div className="pointer-events-none absolute inset-3.5 border border-maroon/25" />
          <p className="font-deva text-[clamp(0.8rem,1.8svh,0.95rem)] text-terracotta/90">{INVOCATION}</p>
          <p className="mt-[0.6svh] font-deva text-[clamp(1.5rem,4.2svh,2.3rem)] leading-tight text-maroon">शुभ विवाह</p>
          <Divider className="my-[1.2svh]" />
          <h1 className="font-display text-[clamp(1.6rem,min(6.4svh,9.7vw),3.5rem)] font-semibold leading-[1.02] text-maroon">
            <span className="block">{couple.bride.full}</span>
            <Parents text={couple.bride.parents} />
            <span className="my-[0.4svh] block text-[clamp(1.4rem,3.6svh,2rem)] leading-none text-terracotta">
              <span aria-hidden>♡</span>
              <span className="sr-only">and</span>
            </span>
            <span className="block">{couple.groom.full}</span>
            <Parents text={couple.groom.parents} />
          </h1>
          <p className="mt-[1.8svh] font-display text-[clamp(1rem,2.5svh,1.3rem)] italic leading-snug text-ink/85">
            Two families. Two traditions.
            <br />
            One beautiful beginning.
          </p>
          <div className="mt-[1.6svh] text-[clamp(0.72rem,1.7svh,0.85rem)] font-semibold uppercase tracking-[0.14em] text-maroon/80 sm:tracking-[0.22em]">
            <Ph text={wedding.date} className="block" />
            <Ph text={`${venue.name}, ${wedding.city}`} className="mt-0.5 block" />
          </div>
          <p className="mx-auto mt-[1.6svh] max-w-sm text-[clamp(0.85rem,1.95svh,1rem)] leading-snug text-ink/75">
            “{wedding.invitationLine}”
          </p>
          <div className="mt-[2.2svh] flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => document.getElementById("palace")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" })}
              className="bg-maroon px-3.5 py-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.12em] sm:px-5 sm:text-[0.72rem] sm:tracking-[0.24em] text-ivory transition-colors hover:bg-maroon-deep"
            >
              Explore the celebration
            </button>
          </div>
        </div>
      </motion.div>
      <Rod />
    </div>
  );
}
