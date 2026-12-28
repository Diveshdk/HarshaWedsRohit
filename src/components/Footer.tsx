import Link from "next/link";
import { navLinks } from "@/content/routes";
import { couple, doors, hasRsvp, siteTitle, wedding, type GuestSide } from "@/content/wedding";
import { Divider, Lock, Ph, Toran } from "./ornaments";
import VisitCounter from "./VisitCounter";

export default function Footer({ side }: { side: GuestSide }) {
  const to = (href: string) => `/${side}${href === "/" ? "" : href}`;
  return (
    <footer className="relative mt-24 bg-maroon-deep text-ivory/80">
      <Toran className="absolute inset-x-0 -top-1 h-14 w-full sm:h-20" count={21} />
      <div className="pointer-events-none absolute inset-0 opacity-30 jali-bg" />
      <div className="relative mx-auto max-w-5xl px-4 pb-10 pt-24 text-center sm:px-6">
        <p className="font-deva text-xl text-gold-soft">॥ शुभ विवाह ॥</p>
        <p className="mt-3 font-display text-5xl font-semibold tracking-[0.12em] text-ivory sm:text-6xl">{siteTitle}</p>
        <p className="mt-1 font-display text-2xl text-gold-soft">
          {couple.bride.first} ♡ {couple.groom.first}
        </p>
        <p className="mt-2 text-sm uppercase tracking-[0.3em] text-ivory/60">
          <Ph text={`${wedding.date} · ${wedding.city}`} />
        </p>
        <Divider tone="ivory" className="my-8" />
        <p className="font-display text-2xl italic text-ivory">We cannot wait to celebrate with you.</p>
        <ul className="mt-10 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[0.7rem] uppercase tracking-[0.2em]">
          {navLinks.map((l) => (
            <li key={l.href}>
              {l.locked ? (
                <span aria-disabled="true" className="inline-flex cursor-not-allowed items-center gap-1 text-ivory/40">
                  {l.label}
                  <Lock className="size-3" />
                  <span className="sr-only">(locked)</span>
                </span>
              ) : (
                <Link href={to(l.href)} className="hover:text-gold-soft">
                  {l.label}
                </Link>
              )}
            </li>
          ))}
          {hasRsvp(side) && (
            <li>
              <Link href={to("/rsvp")} className="text-gold-soft hover:text-ivory">
                RSVP
              </Link>
            </li>
          )}
        </ul>
        <p className="mt-8 text-sm text-ivory/70">
          You came in by the {doors[side].name} door.{" "}
          <Link href="/#doors" className="text-ivory underline decoration-gold underline-offset-4 hover:text-gold-soft">
            Change side
          </Link>
        </p>
        <p className="mt-10 text-xs text-ivory/45">
          Photographs of Harshita &amp; Rohit are the family’s own. Other photographs of Rajasthan are openly licensed placeholders —{" "}
          <Link href={to("/credits")} className="underline decoration-dotted hover:text-ivory/70">
            photo credits
          </Link>
          .
        </p>
        <VisitCounter show className="mt-8 text-sm text-ivory/70" />
        <p className="mt-4 text-xs uppercase tracking-[0.25em] text-ivory/55">
          Made with <span className="text-gold-soft">♡</span> by{" "}
          <a
            href="https://diveshkankani.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="text-ivory underline decoration-gold underline-offset-4 hover:text-gold-soft"
          >
            Divesh Kankani
          </a>
        </p>
      </div>
    </footer>
  );
}
