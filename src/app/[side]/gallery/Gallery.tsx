"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { img, type ImageKey } from "@/content/images";
import { shoots } from "@/content/shoots";

/* The first sections hold real photos of the couple, one per shoot. The rest still have stock photos, which are hidden:
   a section appears by itself once its photos are replaced with real ones (see content/images.ts). */
const ALL_SECTIONS: { name: string; hindi: string; images: ImageKey[] }[] = [
  ...shoots.map((s) => ({
    name: s.name,
    hindi: s.hindi,
    images: [...s.photos.map((p): ImageKey => p.key), ...(s.name === "Golden Hour" ? (["couple-golden-field", "couple-meadow"] as ImageKey[]) : [])],
  })),
  { name: "City Lights", hindi: "शहर की रोशनी", images: ["couple-embrace", "couple-piggyback", "couple-city-lights"] },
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

const SECTIONS = ALL_SECTIONS.map((s) => ({ ...s, images: s.images.filter((key) => !img(key).placeholder) })).filter((s) => s.images.length);

type Item = { key: ImageKey; section: string };

/* How tall each tile is (height ÷ width) and which part of the photo it keeps.
   Varied heights give the pinboard look; the whole photo shows when opened. */
const TILE: Partial<Record<ImageKey, [ratio: number, position: string]>> = {
  "shoot-golden-3": [1.12, "50% 92%"],
  "shoot-golden-8": [1.3, "50% 90%"],
  "couple-golden-field": [1.15, "50% 85%"],
  "shoot-lake-10": [1.2, "50% 0%"],
  "shoot-lake-13": [1.05, "50% 35%"],
  "shoot-lake-9": [1.05, "50% 15%"],
  "shoot-sea-17": [1.05, "50% 85%"],
  "shoot-sea-21": [1.05, "50% 35%"],
};
const ratio = (key: ImageKey) => TILE[key]?.[0] ?? Math.min(1.5, img(key).height / img(key).width);

/** Deal photos into columns so the columns end as level as possible (sections are small enough to try every way). */
function deal(keys: ImageKey[], count: number): number[][] {
  let best: number[] = [];
  let bestGap = Infinity;
  const pick: number[] = [];
  const heights = Array<number>(count).fill(0);
  const go = (i: number) => {
    if (i === keys.length) {
      const gap = Math.max(...heights) - Math.min(...heights);
      if (gap < bestGap - 1e-9) [best, bestGap] = [[...pick], gap];
      return;
    }
    // columns are alike, so never skip past the first empty one
    const columns = Math.min(count, (i ? Math.max(...pick.slice(0, i)) : -1) + 2);
    for (let c = 0; c < columns; c++) {
      const h = ratio(keys[i]) + 0.04;
      pick[i] = c;
      heights[c] += h;
      go(i + 1);
      heights[c] -= h;
    }
  };
  go(0);
  return Array.from({ length: count }, (_, c) => best.flatMap((b, i) => (b === c ? [i] : [])));
}

function Tile({ image, onOpen, sizes }: { image: ImageKey; onOpen: () => void; sizes: string }) {
  const im = img(image);
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Open photo: ${im.alt}`}
      style={{ aspectRatio: `1 / ${ratio(image)}` }}
      className="group relative block w-full grow overflow-hidden rounded-xl bg-ivory-deep shadow-[0_10px_24px_-16px_rgba(48,32,24,.6)] sm:rounded-2xl"
    >
      <Image
        src={im.src}
        alt={im.alt}
        fill
        sizes={sizes}
        style={{ objectPosition: TILE[image]?.[1] }}
        className="object-cover transition-transform duration-[1.1s] ease-out group-hover:scale-[1.04]"
      />
      <span className="absolute inset-x-0 bottom-0 hidden bg-linear-to-t from-umber/80 to-transparent px-4 pb-3 pt-10 text-left text-sm leading-snug text-ivory opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 sm:block">
        {im.alt}
      </span>
    </button>
  );
}

/** A pinboard: columns of uneven tiles that finish level. Shorter columns stretch their tiles a touch to close the last gap. */
function Pinboard({ keys, columns, onOpen, className }: { keys: ImageKey[]; columns: number; onOpen: (i: number) => void; className: string }) {
  // three photos can't fill two columns evenly, so the first one spans both
  const lead = columns === 2 && keys.length === 3 ? 1 : 0;
  const board = useMemo(() => deal(keys.slice(lead), columns), [keys, columns, lead]);
  const width = columns === 2 ? "48vw" : `(max-width: 1152px) ${Math.round(96 / columns)}vw, ${Math.round(1104 / columns)}px`;
  return (
    <div className={className}>
      {lead > 0 && (
        <div className="mb-2.5 flex">
          <Tile image={keys[0]} onOpen={() => onOpen(0)} sizes="94vw" />
        </div>
      )}
      <div className="flex gap-2.5 sm:gap-4">
        {board.map((column, c) => (
          <div key={c} className="flex min-w-0 flex-1 flex-col gap-2.5 sm:gap-4">
            {column.map((i) => (
              <Tile key={keys[i + lead]} image={keys[i + lead]} onOpen={() => onOpen(i + lead)} sizes={width} />
            ))}
          </div>
        ))}
      </div>
    </div>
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
            <Pinboard keys={s.images} columns={2} onOpen={(i) => setOpen(start + i)} className="sm:hidden" />
            <Pinboard keys={s.images} columns={s.images.length === 4 ? 4 : 3} onOpen={(i) => setOpen(start + i)} className="hidden sm:block" />
          </section>
        );
      })}

      <AnimatePresence>{open !== null && <Lightbox items={items} index={open} onClose={close} onStep={step} />}</AnimatePresence>
    </div>
  );
}
