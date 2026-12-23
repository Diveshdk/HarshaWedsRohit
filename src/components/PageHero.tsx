import type { ReactNode } from "react";
import { cuspedArchPath } from "@/lib/arch";
import { Divider, Toran } from "./ornaments";

/** The threshold of each palace room: an arched doorway with the room’s name. */
export default function PageHero({
  hindi,
  title,
  kicker,
  children,
}: {
  hindi: string;
  title: ReactNode;
  kicker?: string;
  children?: ReactNode;
}) {
  return (
    <header className="relative overflow-hidden pt-[calc(var(--nav-h)+1rem)]">
      <Toran className="pointer-events-none mx-auto h-12 w-full max-w-4xl sm:h-16" count={15} />
      <div className="relative mx-auto max-w-3xl px-4 pb-12 pt-10 text-center sm:px-6 sm:pt-14">
        <svg viewBox="0 0 1 1" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-4 bottom-0 top-0 h-full w-[calc(100%-2rem)] sm:inset-x-10 sm:w-[calc(100%-5rem)]" aria-hidden>
          <path d={cuspedArchPath(1, 1, 0.42, 5)} fill="none" stroke="var(--color-gold)" strokeOpacity=".55" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        </svg>
        {kicker && <p className="eyebrow relative">{kicker}</p>}
        <p className="relative mt-3 font-deva text-2xl text-terracotta sm:text-3xl">{hindi}</p>
        <h1 className="relative mt-2 text-[2.6rem] uppercase tracking-[0.06em] sm:text-6xl">{title}</h1>
        <Divider className="relative mt-6" />
        {children && <div className="relative mx-auto mt-6 max-w-xl text-[1.05rem] text-ink/80">{children}</div>}
      </div>
    </header>
  );
}
