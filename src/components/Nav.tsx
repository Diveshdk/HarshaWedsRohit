"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks, rooms } from "@/content/routes";
import { doors, hasRsvp, siteTitle, type GuestSide } from "@/content/wedding";
import { cuspedArchPath } from "@/lib/arch";
import { Lock, Lotus, Toran } from "./ornaments";

function Wordmark({ side, light }: { side: GuestSide; light: boolean }) {
  return (
    <Link href={`/${side}`} className="flex flex-col leading-none" aria-label={`${siteTitle} — home, ${doors[side].side}`}>
      <span className={`font-display text-[1.65rem] font-semibold tracking-[0.12em] ${light ? "text-ivory" : "text-maroon"}`}>{siteTitle}</span>
      <span className={`mt-0.5 text-[0.68rem] font-medium tracking-[0.04em] ${light ? "text-gold-soft" : "text-terracotta"}`}>{doors[side].name}</span>
    </Link>
  );
}

export default function Nav({ side }: { side: GuestSide }) {
  const pathname = usePathname();
  const home = `/${side}`;
  const to = (href: string) => (href === "/" ? home : home + href);
  const [open, setOpen] = useState(false);
  const atHome = pathname === home;
  const [overCourtyard, setOverCourtyard] = useState(atHome);

  // the bar floats transparently while the opening photograph is behind it
  useEffect(() => {
    const el = atHome ? document.getElementById("arrival") : null;
    if (!el) {
      setOverCourtyard(false);
      return;
    }
    const io = new IntersectionObserver(([e]) => setOverCourtyard(e.isIntersecting), { rootMargin: "-70px 0px 0px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [atHome]);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // over the golden-hour photo the bar is see-through, with dark lettering
  const clear = overCourtyard && !open;
  const light = false;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-500 ${
          clear ? "bg-transparent" : "bg-ivory shadow-[0_1px_0_var(--color-gold-soft)]"
        }`}
      >
        <nav className="mx-auto flex h-[var(--nav-h)] max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-6" aria-label="Main">
          <Wordmark side={side} light={light} />

          <ul className="hidden items-center gap-[clamp(0.6rem,1.15vw,1.3rem)] xl:flex">
            {navLinks.map((l) => {
              const active = l.href === "/" ? atHome : pathname.startsWith(to(l.href));
              return (
                <li key={l.href}>
                  {l.locked ? (
                    <span aria-disabled="true" className="flex cursor-not-allowed items-center gap-1 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-maroon/45">
                      {l.label}
                      <Lock className="size-3" />
                      <span className="sr-only">(locked)</span>
                    </span>
                  ) : (
                  <Link
                    href={to(l.href)}
                    aria-current={active ? "page" : undefined}
                    className={`relative py-2 text-[0.7rem] font-semibold uppercase tracking-[0.18em] transition-colors ${
                      light ? "text-ivory/90 hover:text-ivory" : "text-maroon/80 hover:text-maroon"
                    } ${active ? (light ? "!text-ivory" : "!text-maroon") : ""}`}
                  >
                    {l.label}
                    {active && <span className="absolute -bottom-0.5 left-1/2 size-1 -translate-x-1/2 rotate-45 bg-gold" />}
                  </Link>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            {hasRsvp(side) && (
              <Link
                href={to("/rsvp")}
                className={`border px-4 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.22em] transition-colors ${
                  light
                    ? "border-ivory/70 text-ivory hover:bg-ivory hover:text-maroon"
                    : "border-maroon bg-maroon text-ivory hover:bg-maroon-deep"
                }`}
              >
                RSVP
              </Link>
            )}
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="palace-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className={`flex size-10 flex-col items-center justify-center gap-[5px] xl:hidden ${light ? "text-ivory" : "text-maroon"}`}
            >
              <span className={`h-px w-6 bg-current transition-transform ${open ? "translate-y-[6px] rotate-45" : ""}`} />
              <span className={`h-px w-4 bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
              <span className={`h-px w-6 bg-current transition-transform ${open ? "-translate-y-[6px] -rotate-45" : ""}`} />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="palace-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Palace rooms"
            className="fixed inset-0 z-40 overflow-y-auto bg-maroon-deep text-ivory"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease: [0.65, 0, 0.35, 1] }}
          >
            <div className="pointer-events-none absolute inset-0 opacity-50 jali-bg" />
            <Toran className="pointer-events-none absolute inset-x-0 top-[var(--nav-h)] h-16 w-full opacity-90" count={17} />
            <div className="relative mx-auto flex min-h-full max-w-md flex-col px-6 pb-10 pt-[calc(var(--nav-h)+5rem)]">
              {/* the menu sits inside a great arch */}
              <svg viewBox="0 0 1 1" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-3 bottom-4 top-[calc(var(--nav-h)+3.5rem)] h-[calc(100%-var(--nav-h)-4.5rem)] w-[calc(100%-1.5rem)]" aria-hidden>
                <path d={cuspedArchPath(1, 1, 0.16, 5)} fill="none" stroke="var(--color-gold)" strokeOpacity=".55" strokeWidth="1" vectorEffect="non-scaling-stroke" />
              </svg>
              <Lotus className="mx-auto mb-4 h-6 w-10 text-gold" />
              <p className="text-center font-deva text-lg text-gold-soft">पधारो म्हारे देस</p>
              <p className="eyebrow mb-6 text-center !text-ivory/60">Welcome to our home</p>
              <ul className="space-y-1 text-center">
                <li>
                  <Link href={home} className="block py-1.5 font-display text-3xl text-ivory hover:text-gold-soft">
                    Home
                  </Link>
                </li>
                {rooms.map((r, i) => (
                  <motion.li key={r.href} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.035 }}>
                    {r.locked ? (
                      <span aria-disabled="true" className="block cursor-not-allowed py-1.5 text-ivory/45">
                        <span className="font-display text-3xl">{r.label}</span>
                        <Lock className="ml-2 inline size-4 align-baseline" />
                        <span className="sr-only">(locked)</span>
                      </span>
                    ) : (
                      <Link href={to(r.href)} className="group block py-1.5">
                        <span className="font-display text-3xl text-ivory group-hover:text-gold-soft">{r.label}</span>
                        <span className="ml-2 font-deva text-sm text-gold-soft/70">{r.hindi}</span>
                      </Link>
                    )}
                  </motion.li>
                ))}
              </ul>
              <div className="mt-6 flex justify-center gap-6 text-sm uppercase tracking-[0.25em] text-ivory/70">
                <Link href={to("/faq")} className="hover:text-ivory">FAQ</Link>
                <span className="text-gold">◆</span>
                <Link href={to("/contact")} className="hover:text-ivory">Contact</Link>
              </div>
              {hasRsvp(side) && (
                <Link
                  href={to("/rsvp")}
                  className="mx-auto mt-8 border border-gold px-8 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-ivory hover:bg-gold hover:text-maroon-deep"
                >
                  RSVP
                </Link>
              )}
              <Link href="/#doors" className="mx-auto mt-8 text-sm text-ivory/75 underline decoration-gold underline-offset-4 hover:text-ivory">
                Change side
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
