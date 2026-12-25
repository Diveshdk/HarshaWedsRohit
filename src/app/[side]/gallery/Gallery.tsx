"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { img, type ImageKey } from "@/content/images";

/* The first section holds real photos of the couple; the rest are placeholders to replace (see content/images.ts). */
const SECTIONS: { name: string; hindi: string; images: ImageKey[] }[] = [
  {
    name: "Harshita & Rohit",
    hindi: "हम दोनों",
    images: ["couple-golden-field", "couple-meadow", "couple-embrace", "couple-piggyback", "couple-city-lights"],
  },
  { name: "Our Story", hindi: "कहानी", images: ["jaisalmer-balcony", "jag-mandir", "thar-dunes", "amer-dusk"] },
  { name: "Families", hindi: "परिवार", images: ["patrika-gate", "mubarak-gate", "city-palace-jaipur"] },
  { name: "Engagement", hindi: "सगाई", images: ["silver-art", "sheesh-mahal", "diya-lamp"] },
  { name: "Mehendi", hindi: "मेहंदी", images: ["mehndi", "mehndi-2", "bandhani-2"] },
  { name: "Haldi", hindi: "हल्दी", images: ["haldi", "marigold", "bandhani"] },
  { name: "Sangeet", hindi: "संगीत", images: ["kalbelia", "kalbelia-2", "diya-lamp"] },
  { name: "Wedding", hindi: "विवाह", images: ["marigold-2", "diyas", "lake-palace", "city-palace-courtyard"] },
  {
    name: "Celebrations",
    hindi: "उत्सव",
    images: ["hawa-mahal", "amer-courtyard", "mehrangarh", "jaisalmer-fort", "udaipur-city-palace", "thar-sunset", "mehrangarh-gate", "jharokha-mehrangarh"],
  },
];

type Item = { key: ImageKey; section: string };

function Frame({ item, onOpen, index }: { item: Item; onOpen: () => void; index: number }) {
  const im = img(item.key);
  const jharokha = index % 5 === 1;
  return (
    <motion.figure
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="mb-6 break-inside-avoid"
    >
      <button type="button" onClick={onOpen} className="group relative block w-full text-left" aria-label={`Open photo: ${im.alt}`}>
        {/* painted mat with a gold hairline and corner jewels */}
        <div className="relative bg-ivory-deep p-2.5 shadow-[0_1px_0_var(--color-gold-soft),0_14px_30px_-22px_rgba(48,32,24,.6)] sm:p-3">
          <div className="relative overflow-hidden" style={jharokha ? { clipPath: "url(#clip-jharokha)" } : undefined}>
            <Image
              src={im.src}
              alt={im.alt}
              width={im.width}
              height={im.height}
              sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 360px"
              className="h-auto w-full transition-transform duration-[1.1s] ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-umber/0 transition-colors duration-500 group-hover:bg-umber/15" />
          </div>
          <div className="pointer-events-none absolute inset-1.5 border border-gold/50" />
          {["left-0.5 top-0.5", "right-0.5 top-0.5", "bottom-0.5 left-0.5", "bottom-0.5 right-0.5"].map((p) => (
            <span key={p} className={`pointer-events-none absolute ${p} size-2 rotate-45 bg-gold/80`} />
          ))}
        </div>
        <figcaption className="mt-2 px-1 text-sm leading-snug text-ink/60 opacity-80 transition-opacity group-hover:opacity-100">{im.alt}</figcaption>
      </button>
    </motion.figure>
  );
}

function Lightbox({ items, index, onClose, onStep }: { items: Item[]; index: number; onClose: () => void; onStep: (d: number) => void }) {
  const item = items[index];
  const im = img(item.key);
  const touch = useRef<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
    };
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [onClose, onStep]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      className="fixed inset-0 z-[70] flex flex-col bg-umber/95 text-ivory"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touch.current === null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 50) onStep(dx < 0 ? 1 : -1);
        touch.current = null;
      }}
    >
      <div className="flex items-center justify-between px-4 py-3 sm:px-6">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.25em] text-ivory/70">
          {item.section} · {index + 1} / {items.length}
        </p>
        <button ref={closeRef} type="button" onClick={onClose} className="px-2 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.25em] hover:text-gold-soft">
          Close ✕
        </button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 sm:px-16" onClick={onClose}>
        <AnimatePresence mode="wait">
          <motion.div
            key={item.key}
            className="relative h-full w-full"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Image src={im.src} alt={im.alt} fill sizes="100vw" className="object-contain" onClick={(e) => e.stopPropagation()} />
          </motion.div>
        </AnimatePresence>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onStep(-1);
          }}
          className="absolute left-1 top-1/2 -translate-y-1/2 p-3 font-display text-4xl text-ivory/70 hover:text-ivory sm:left-4"
          aria-label="Previous photo"
        >
          ‹
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onStep(1);
          }}
          className="absolute right-1 top-1/2 -translate-y-1/2 p-3 font-display text-4xl text-ivory/70 hover:text-ivory sm:right-4"
          aria-label="Next photo"
        >
          ›
        </button>
      </div>
      <div className="px-4 py-4 text-center">
        <p className="font-display text-lg italic">{im.alt}</p>
        {im.credit && (
          <p className="mt-1 text-xs text-ivory/50">
            Placeholder photo ·{" "}
            <a href={im.credit.source} target="_blank" rel="noopener noreferrer" className="underline decoration-dotted">
              {im.credit.artist}
            </a>{" "}
            · {im.credit.license}
          </p>
        )}
      </div>
    </motion.div>
  );
}

export default function Gallery() {
  const [active, setActive] = useState<string>("All");
  const [open, setOpen] = useState<number | null>(null);

  const visible = useMemo(() => SECTIONS.filter((s) => active === "All" || s.name === active), [active]);
  const items: Item[] = useMemo(() => visible.flatMap((s) => s.images.map((key) => ({ key, section: s.name }))), [visible]);

  const step = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + items.length) % items.length)), [items.length]);
  const close = useCallback(() => setOpen(null), []);

  let running = 0;
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <div role="tablist" aria-label="Gallery sections" className="flex flex-wrap justify-center gap-x-1 gap-y-2">
        {["All", ...SECTIONS.map((s) => s.name)].map((name) => (
          <button
            key={name}
            role="tab"
            aria-selected={active === name}
            onClick={() => setActive(name)}
            className={`px-3 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.2em] transition-colors ${
              active === name ? "bg-maroon text-ivory" : "text-maroon/75 hover:text-maroon"
            }`}
          >
            {name}
          </button>
        ))}
      </div>

      <p className="mx-auto mt-6 max-w-xl text-center text-sm text-ink/55">
        These are placeholder photographs of Rajasthan. Harshita and Rohit’s own photographs will be added here.
      </p>

      {visible.map((s) => {
        const start = running;
        running += s.images.length;
        return (
          <section key={s.name} className="mt-14" aria-labelledby={`g-${s.name}`}>
            <div className="mb-8 flex items-center gap-4">
              <span className="h-px flex-1 bg-gold/50" />
              <h2 id={`g-${s.name}`} className="text-center text-2xl uppercase tracking-[0.06em] sm:text-3xl sm:tracking-[0.08em]">
                <span className="mr-2 font-deva text-xl font-normal normal-case tracking-normal text-terracotta">{s.hindi}</span>
                {s.name}
              </h2>
              <span className="h-px flex-1 bg-gold/50" />
            </div>
            <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
              <AnimatePresence>
                {s.images.map((key, i) => (
                  <Frame key={key} item={{ key, section: s.name }} index={start + i} onOpen={() => setOpen(start + i)} />
                ))}
              </AnimatePresence>
            </div>
          </section>
        );
      })}

      <AnimatePresence>{open !== null && <Lightbox items={items} index={open} onClose={close} onStep={step} />}</AnimatePresence>
    </div>
  );
}
