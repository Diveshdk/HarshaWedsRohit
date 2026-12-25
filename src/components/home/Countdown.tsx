"use client";

import { useEffect, useState } from "react";
import { eventsFor, type GuestSide } from "@/content/wedding";
import { Lotus } from "../ornaments";

const UNITS = [
  ["Days", "दिन", 86400],
  ["Hours", "घंटे", 3600],
  ["Minutes", "मिनट", 60],
  ["Seconds", "पल", 1],
] as const;

/** Time left until the first ceremony this side of the family attends. */
export default function Countdown({ side }: { side: GuestSide }) {
  const first = eventsFor(side)
    .map((e) => e.isoStart)
    .filter((s): s is string => !!s)
    .sort()[0];
  const target = new Date(first).getTime();
  // rendered on the client only, so the server and the browser never disagree
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const left = now === null ? null : Math.max(0, Math.floor((target - now) / 1000));
  const begun = left === 0;

  return (
    <section className="relative overflow-hidden bg-maroon-deep py-16 text-center text-ivory sm:py-20" aria-label="Countdown to the wedding">
      <div className="pointer-events-none absolute inset-0 opacity-35 jali-bg" />
      <div className="relative mx-auto max-w-4xl px-5">
        <Lotus className="mx-auto h-6 w-10 text-gold-soft" />
        <p className="mt-3 font-deva text-xl text-gold-soft">शुभ घड़ी</p>
        <h2 className="mt-1 text-4xl text-ivory sm:text-5xl">{begun ? "The celebrations have begun" : "Counting the moments"}</h2>
        {!begun && (
          <div className="mx-auto mt-10 grid max-w-2xl grid-cols-4 gap-2 sm:gap-5" role="timer" aria-live="off">
            {UNITS.map(([label, hindi, size], i) => {
              const value = left === null ? null : i === 0 ? Math.floor(left / size) : Math.floor((left % UNITS[i - 1][2]) / size);
              return (
                <div key={label} className="relative border border-gold/60 px-1 pb-3 pt-4 shadow-[inset_0_0_0_3px_#3e1218,inset_0_0_0_4px_rgba(205,178,122,.35)] sm:pb-4 sm:pt-6">
                  <div className="font-display text-[clamp(2rem,9vw,4rem)] font-semibold leading-none tabular-nums text-gold-soft">
                    {value === null ? "—" : String(value).padStart(2, "0")}
                  </div>
                  <div className="mt-2 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-ivory/75 sm:text-xs sm:tracking-[0.25em]">{label}</div>
                  <div className="font-deva text-xs text-gold-soft/70 sm:text-sm">{hindi}</div>
                </div>
              );
            })}
          </div>
        )}
        <p className="mt-8 font-display text-lg italic text-ivory/80">
          until the first ceremony, {new Date(first).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" })}
        </p>
      </div>
    </section>
  );
}
