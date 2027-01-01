import type { Metadata } from "next";
import { preview } from "@/lib/meta";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import ActionLink, { mapsUrl } from "@/components/ActionLink";
import { ArchPhoto } from "@/components/frames";
import { Divider, Ph } from "@/components/ornaments";
import Reveal from "@/components/Reveal";
import { hasRsvp, isPlaceholder, sights, travel, venueFor } from "@/content/wedding";
import { getSide, type SideProps } from "@/lib/side";

export const metadata: Metadata = { title: "Travel", ...preview("travel") };

const icon = { className: "h-12 w-12 text-maroon", fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const Icons = {
  air: (
    <svg viewBox="0 0 48 48" {...icon} aria-hidden>
      <path d="M6 28l14-4 10-14c1.5-2 4-2 4 0l-4 14 10 2 3-4h2l-2 7 2 7h-2l-3-4-10 2 4 14c0 2-2.5 2-4 0L20 32 6 28z" />
    </svg>
  ),
  train: (
    <svg viewBox="0 0 48 48" {...icon} aria-hidden>
      <rect x="12" y="6" width="24" height="28" rx="4" />
      <path d="M12 20h24M18 6v14M30 6v14M17 40l-4 4M31 40l4 4M16 34l-2 6h20l-2-6" />
      <circle cx="18" cy="27" r="1.5" />
      <circle cx="30" cy="27" r="1.5" />
    </svg>
  ),
  road: (
    <svg viewBox="0 0 48 48" {...icon} aria-hidden>
      <path d="M18 4L8 44M30 4l10 40M24 8v5M24 19v6M24 31v8" />
    </svg>
  ),
  local: (
    <svg viewBox="0 0 48 48" {...icon} aria-hidden>
      <path d="M8 34V20c0-6 6-10 14-10h6l10 12v12H8z" />
      <path d="M22 10v12h16M8 26h14" />
      <circle cx="15" cy="36" r="4" />
      <circle cx="33" cy="36" r="4" />
    </svg>
  ),

};

/* Google Maps route; with no start point it begins from wherever the guest is */
const directions = (to: string, from?: string) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(to)}${from ? `&origin=${encodeURIComponent(from)}` : ""}`;

function Leg({ id, title, hindi, iconKey, from, venue, children }: { venue: ReturnType<typeof venueFor>; id: string; title: string; hindi: string; iconKey: keyof typeof Icons; from?: string; children: React.ReactNode }) {
  return (
    <Reveal className="h-full">
      <section id={id} className="relative flex h-full scroll-mt-28 flex-col bg-ivory-deep/60 px-6 pb-8 pt-10 text-center">
        <div className="pointer-events-none absolute inset-2 border border-gold/50" />
        <div className="mx-auto flex size-20 items-center justify-center bg-sand-light" style={{ clipPath: "url(#clip-cusped-low)" }}>
          {Icons[iconKey]}
        </div>
        <p className="mt-4 font-deva text-lg text-terracotta">{hindi}</p>
        <h2 className="text-3xl uppercase tracking-[0.06em]">{title}</h2>
        <div className="mt-4 text-left text-ink/80">{children}</div>
        {venue.mapQuery && (
          <div className="relative mt-auto pt-6">
            <ActionLink href={directions(venue.mapQuery, from)} external>
              {from ? "Route to venue" : "Directions from here"}
            </ActionLink>
          </div>
        )}
      </section>
    </Reveal>
  );
}

/* rows and notes that are still [PLACEHOLDERS] are left out */
const Row = ({ k, v }: { k: string; v: string }) =>
  isPlaceholder(k) || isPlaceholder(v) ? null : (
    <div className="flex justify-between gap-4 border-b border-dashed border-gold/50 py-2 text-[0.95rem]">
      <span className="eyebrow !text-[0.62rem] leading-6">{k}</span>
      <span className="text-right">{v}</span>
    </div>
  );

const Note = ({ text }: { text: string }) => (isPlaceholder(text) ? null : <p className="mt-4 text-sm">{text}</p>);

export default async function TravelPage({ params }: SideProps) {
  const side = await getSide(params);
  const venue = venueFor(side);
  const hasLocal = !isPlaceholder(travel.local.notes);
  return (
    <>
      <PageHero hindi="सफ़र" title="The Journey to the Wedding" kicker="Getting here">
        Everything you need to reach <Ph text={venue.name} /> in <Ph text={venue.city} /> — by air, by rail or by road.
      </PageHero>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <nav aria-label="Travel sections" className="mb-12 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-maroon/75">
          {[
            ["air", "By Air"],
            ["train", "By Train"],
            ["road", "By Road"],
            ...(hasLocal ? [["local", "Local Transport"]] : []),
            ["explore", "Places to Visit"],
          ].map(([id, label]) => (
            <a key={id} href={`#${id}`} className="hover:text-terracotta">
              {label}
            </a>
          ))}
        </nav>

        <div className="grid gap-6 md:grid-cols-3">
          <Leg venue={venue} id="air" title="By Air" hindi="हवाई मार्ग" iconKey="air" from="Dr. Babasaheb Ambedkar International Airport, Nagpur">
            <Row k="Airport" v={travel.air.airport} />
            <Row k="To venue" v={travel.air.distance} />
            <Note text={travel.air.notes} />
          </Leg>
          <Leg venue={venue} id="train" title="By Train" hindi="रेल मार्ग" iconKey="train" from="Chandrapur Railway Station, Maharashtra">
            <Row k="Station" v={travel.train.station} />
            <Row k="To venue" v={travel.train.distance} />
            <Note text={travel.train.notes} />
          </Leg>
          <Leg venue={venue} id="road" title="By Road" hindi="सड़क मार्ग" iconKey="road">
            {travel.road.from.map((r, i) => (
              <Row key={i} k={r.city} v={r.time} />
            ))}
            <Note text={travel.road.notes} />
          </Leg>
        </div>

        {hasLocal && (
          <div className="mt-16 grid items-center gap-10 md:grid-cols-[1fr_1.3fr]">
            <Reveal>
              <ArchPhoto image="jaisalmer-fort" className="mx-auto aspect-[4/5] w-full max-w-[380px]" sizes="380px" />
            </Reveal>
            <Leg venue={venue} id="local" title="Local Transport" hindi="स्थानीय यातायात" iconKey="local">
              <p>{travel.local.notes}</p>
            </Leg>
          </div>
        )}

        <p className="mt-12 text-center text-ink/75">
          Need help with travel?{" "}
          {hasRsvp(side) && (
            <>
              Mention it on your{" "}
              <Link href={`/${side}/rsvp`} className="text-maroon underline decoration-gold underline-offset-4">RSVP</Link> or{" "}
            </>
          )}
          <Link href={`/${side}/contact`} className="text-maroon underline decoration-gold underline-offset-4">{hasRsvp(side) ? "contact the family" : "Contact the family"}</Link>.
        </p>

        <section id="explore" className="mt-20 scroll-mt-28" aria-labelledby="explore-h">
          <div className="text-center">
            <p className="font-deva text-xl text-terracotta">दर्शन</p>
            <h2 id="explore-h" className="text-4xl uppercase tracking-[0.06em]">Places to Visit</h2>
            <Divider className="mt-4" />
            <p className="mx-auto mt-4 max-w-md text-ink/75">Have some time to spare? Here is what to see in and around Chandrapur.</p>
          </div>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {sights.map((p) => (
              <li key={p.name} className="flex flex-col items-center border border-gold/60 bg-ivory-deep/60 px-6 py-8 text-center">
                <h3 className="text-2xl">{p.name}</h3>
                <p className="mb-5 mt-2 text-sm text-ink/70">{p.note}</p>
                <div className="mt-auto">
                  <ActionLink href={mapsUrl(`${p.name}, Chandrapur`)} external>
                    View on Google
                  </ActionLink>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
