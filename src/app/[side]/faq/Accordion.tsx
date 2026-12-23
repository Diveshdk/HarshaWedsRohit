"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import type { Faq } from "@/content/wedding";
import { Ph } from "@/components/ornaments";

export default function Accordion({ faqs, base }: { faqs: Faq[]; base: string }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="mx-auto max-w-3xl">
      {/* quick index */}
      <nav aria-label="Questions" className="mb-10 grid gap-x-6 gap-y-1 sm:grid-cols-2">
        {faqs.map((f, i) => (
          <a
            key={f.q}
            href={`#q${i}`}
            onClick={() => setOpen(i)}
            className="flex gap-3 py-1 text-[0.95rem] text-maroon/80 hover:text-terracotta"
          >
            <span className="font-display text-gold">{String(i + 1).padStart(2, "0")}</span>
            {f.q}
          </a>
        ))}
      </nav>

      <ul className="border-t border-gold/60">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <li key={f.q} id={`q${i}`} className="scroll-mt-28 border-b border-gold/60">
              <h2>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`a${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="group flex w-full items-center gap-4 py-5 text-left"
                >
                  <span className="font-display text-lg text-gold">{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex-1 font-display text-2xl font-semibold text-maroon group-hover:text-terracotta sm:text-[1.7rem]">{f.q}</span>
                  <span
                    className={`flex size-7 shrink-0 items-center justify-center border border-gold text-maroon transition-transform duration-300 ${isOpen ? "rotate-45 bg-maroon text-ivory" : ""}`}
                    aria-hidden
                  >
                    +
                  </span>
                </button>
              </h2>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`a${i}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pb-6 pl-10 pr-4 text-[1.05rem] text-ink/80">
                      <p>
                        <Ph text={f.a} />
                      </p>
                      {f.link && (
                        <Link href={base + f.link.href} className="mt-3 inline-block text-sm font-semibold uppercase tracking-[0.18em] text-terracotta hover:text-maroon">
                          {f.link.label} →
                        </Link>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
