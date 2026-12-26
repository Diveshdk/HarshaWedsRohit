"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { isPlaceholder, storyChapters } from "@/content/wedding";
import { ArchPhoto } from "@/components/frames";
import { Lotus } from "@/components/ornaments";

const DEVA_NUM = ["१", "२", "३", "४", "५"];

function Chapter({ c, i }: { c: (typeof storyChapters)[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [50, -50]);
  const textY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [30, -30]);
  const fade = useTransform(scrollYProgress, [0.05, 0.3], reduce ? [1, 1] : [0, 1]);
  const flip = i % 2 === 1;

  return (
    <div ref={ref} className="relative grid items-center gap-10 py-16 md:grid-cols-2 md:gap-16 md:py-24">
      <motion.div style={{ y }} className={flip ? "md:order-2" : ""}>
        <ArchPhoto image={c.image} className="mx-auto aspect-[4/5] w-full max-w-[420px]" sizes="(max-width: 768px) 90vw, 420px" />
      </motion.div>
      <motion.div style={{ y: textY, opacity: fade }} className={`text-center md:text-left ${flip ? "md:text-right" : ""}`}>
        <p className="eyebrow">
          अध्याय {DEVA_NUM[i]} · Chapter {i + 1}
        </p>
        <h2 className="mt-3 text-5xl sm:text-6xl">{c.title}</h2>
        <p className="mt-2 font-deva text-2xl text-terracotta">{c.hindi}</p>
        <p className="mt-6 font-display text-[1.45rem] italic leading-relaxed text-ink/85">{c.body}</p>
        {!isPlaceholder(c.placeholder) && <p className="mt-5 text-sm text-ink/60">{c.placeholder}</p>}
      </motion.div>
    </div>
  );
}

export default function StoryChapters() {
  return (
    <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
      {/* the thread that runs through every chapter */}
      <div className="absolute bottom-24 left-1/2 top-0 hidden w-px -translate-x-1/2 bg-gold/40 md:block" aria-hidden />
      {storyChapters.map((c, i) => (
        <div key={c.title}>
          <Chapter c={c} i={i} />
          {i < storyChapters.length - 1 && (
            <div className="relative flex justify-center" aria-hidden>
              <span className="bg-ivory px-3">
                <Lotus className="h-6 w-10 text-gold" />
              </span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
