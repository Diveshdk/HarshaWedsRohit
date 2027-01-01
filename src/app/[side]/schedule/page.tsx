import type { Metadata } from "next";
import { preview } from "@/lib/meta";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import ActionLink, { mapsUrl } from "@/components/ActionLink";
import CalendarButton from "@/components/CalendarButton";
import { ArchPhoto } from "@/components/frames";
import { isLocked } from "@/content/routes";
import { daysBySide, eventImages, eventsFor, sideLabel } from "@/content/wedding";
import { getSide, type SideProps } from "@/lib/side";

export const metadata: Metadata = { title: "Schedule", ...preview("schedule") };

export default async function SchedulePage({ params }: SideProps) {
  const side = await getSide(params);
  const days = daysBySide[side];
  const events = eventsFor(side);
  return (
    <>
      <PageHero hindi="कार्यक्रम" title="The Schedule" kicker="Everything, day by day">
        {side === "bride"
          ? "Every function for the bride’s side on 24 and 25 January 2027, at Shri Balaji Mandir, Imperial Lawn and Rani Khet, Datala Road, Chandrapur."
          : "Every function for the groom’s side on 24 and 25 January 2027, at Shri Balaji Mandir, Imperial Lawn and Rani Khet, Datala Road, Chandrapur."}
      </PageHero>

      {/* day selector — sticky so it is always one tap away */}
      <nav aria-label="Days" className="sticky top-[var(--nav-h)] z-30 border-y border-gold/40 bg-ivory">
        <ul className="mx-auto flex max-w-3xl justify-center">
          {days.map((d) => (
            <li key={d.day} className="flex-1">
              <a href={`#day-${d.day}`} className="block px-2 py-3 text-center hover:bg-sand-light/60">
                <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-terracotta">{d.label}</span>
                <span className="block font-display text-base text-maroon sm:text-lg">{d.theme}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {days.map((d) => (
          <section key={d.day} id={`day-${d.day}`} className="scroll-mt-[calc(var(--nav-h)+5rem)] pt-14">
            <header className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 border-b-2 border-maroon pb-4">
              <div>
                <p className="eyebrow">{d.theme}</p>
                <h2 className="mt-2 text-4xl sm:text-5xl">{d.date}</h2>
              </div>
              <p className="font-deva leading-relaxed text-terracotta">
                {d.verse.map((v) => (
                  <span key={v} className="block">
                    {v}
                  </span>
                ))}
              </p>
            </header>

            <ol>
              {events
                .filter((e) => e.day === d.day)
                .map((e) => (
                  <li
                    key={e.slug}
                    id={e.slug}
                    className="grid scroll-mt-[calc(var(--nav-h)+6rem)] gap-x-8 gap-y-3 border-b border-gold/50 py-7 md:grid-cols-[180px_1fr_auto]"
                  >
                    <div>
                      <p className="whitespace-nowrap font-display text-[1.7rem] font-semibold leading-tight text-maroon">{e.time}</p>
                      {e.timeNote && <p className="mt-1 text-sm font-medium leading-snug text-terracotta">{e.timeNote}</p>}
                      <ArchPhoto image={eventImages[e.slug]} shape="cusped-low" className="mt-4 aspect-[4/5] w-full max-w-[220px] md:max-w-none" sizes="(max-width: 768px) 220px, 180px" />
                    </div>
                    <div>
                      <h3 className="text-[1.7rem]">{e.name}</h3>
                      <p className="font-deva text-lg text-terracotta">{e.hindi}</p>
                      <p className="mt-2 text-ink/80">{e.description}</p>
                      <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-[0.95rem]">
                        <dt className="font-semibold text-maroon">For</dt>
                        <dd>{sideLabel[e.side]}</dd>
                        <dt className="font-semibold text-maroon">Where</dt>
                        <dd>{e.location ?? `${e.place.name}, ${e.place.address}`}</dd>
                        {e.dressCode && (
                          <>
                            <dt className="font-semibold text-maroon">Wear</dt>
                            <dd>
                              {e.dressCode}
                              {!isLocked("/dress-code") && (
                                <>
                                  {" "}
                                  <Link href={`/${side}/dress-code`} className="text-terracotta underline decoration-gold underline-offset-2">
                                    guide
                                  </Link>
                                </>
                              )}
                            </dd>
                          </>
                        )}
                      </dl>
                    </div>
                    <div className="flex flex-wrap items-start gap-2 md:flex-col md:items-stretch">
                      <ActionLink href={mapsUrl(e.place.mapQuery)} external className="justify-center">
                        Map
                      </ActionLink>
                      <CalendarButton event={e} />
                    </div>
                  </li>
                ))}
            </ol>
          </section>
        ))}
        <p className="mt-16 text-center text-ink/70">
          Have a question about timings? <Link href={`/${side}/faq`} className="text-maroon underline decoration-gold underline-offset-4">Read the FAQ</Link> or{" "}
          <Link href={`/${side}/contact`} className="text-maroon underline decoration-gold underline-offset-4">call either family</Link>.
        </p>
      </div>
    </>
  );
}
