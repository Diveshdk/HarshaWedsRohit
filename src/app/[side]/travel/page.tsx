import type { Metadata } from "next";
import { preview } from "@/lib/meta";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { ArchPhoto } from "@/components/frames";
import { CardFrame, Divider, Ph } from "@/components/ornaments";
import Reveal from "@/components/Reveal";
import { hasRsvp, travel, venue } from "@/content/wedding";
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
  stay: (
    <svg viewBox="0 0 48 48" {...icon} aria-hidden>
      <path d="M6 42h36M10 42V20h28v22M14 20c0-6 4-10 10-12 6 2 10 6 10 12" />
      <path d="M20 42v-9a4 4 0 0 1 8 0v9M14 26h4M30 26h4M24 4v4" />
    </svg>
  ),
  parking: (
    <svg viewBox="0 0 48 48" {...icon} aria-hidden>
      <rect x="8" y="8" width="32" height="32" rx="2" />
      <path d="M19 34V14h7a6 6 0 0 1 0 12h-7" />
    </svg>
  ),
};

function Leg({ id, title, hindi, iconKey, children }: { id: string; title: string; hindi: string; iconKey: keyof typeof Icons; children: React.ReactNode }) {
  return (
    <Reveal>
      <section id={id} className="relative scroll-mt-28 bg-ivory-deep/60 px-6 pb-8 pt-10 text-center">
        <div className="pointer-events-none absolute inset-2 border border-gold/50" />
        <div className="mx-auto flex size-20 items-center justify-center bg-sand-light" style={{ clipPath: "url(#clip-cusped-low)" }}>
          {Icons[iconKey]}
        </div>
        <p className="mt-4 font-deva text-lg text-terracotta">{hindi}</p>
        <h2 className="text-3xl uppercase tracking-[0.06em]">{title}</h2>
        <div className="mt-4 text-left text-ink/80">{children}</div>
      </section>
    </Reveal>
  );
}

const Row = ({ k, v }: { k: string; v: string }) => (
  <div className="flex justify-between gap-4 border-b border-dashed border-gold/50 py-2 text-[0.95rem]">
    <span className="eyebrow !text-[0.62rem] leading-6">{k}</span>
    <span className="text-right">
      <Ph text={v} />
    </span>
  </div>
);

export default async function TravelPage({ params }: SideProps) {
  const side = await getSide(params);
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
            ["local", "Local Transport"],
            ["stay", "Stay"],
            ["parking", "Parking"],
          ].map(([id, label]) => (
            <a key={id} href={`#${id}`} className="hover:text-terracotta">
              {label}
            </a>
          ))}
        </nav>

        <div className="grid gap-6 md:grid-cols-3">
          <Leg id="air" title="By Air" hindi="हवाई मार्ग" iconKey="air">
            <Row k="Airport" v={travel.air.airport} />
            <Row k="To venue" v={travel.air.distance} />
            <p className="mt-4 text-sm"><Ph text={travel.air.notes} /></p>
          </Leg>
          <Leg id="train" title="By Train" hindi="रेल मार्ग" iconKey="train">
            <Row k="Station" v={travel.train.station} />
            <Row k="To venue" v={travel.train.distance} />
            <p className="mt-4 text-sm"><Ph text={travel.train.notes} /></p>
          </Leg>
          <Leg id="road" title="By Road" hindi="सड़क मार्ग" iconKey="road">
            {travel.road.from.map((r, i) => (
              <Row key={i} k={r.city} v={r.time} />
            ))}
            <p className="mt-4 text-sm"><Ph text={travel.road.notes} /></p>
          </Leg>
        </div>

        <div className="mt-16 grid items-center gap-10 md:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <ArchPhoto image="jaisalmer-fort" className="mx-auto aspect-[4/5] w-full max-w-[380px]" sizes="380px" />
          </Reveal>
          <div className="space-y-6">
            <Leg id="local" title="Local Transport" hindi="स्थानीय यातायात" iconKey="local">
              <p><Ph text={travel.local.notes} /></p>
            </Leg>
            <Leg id="parking" title="Parking" hindi="पार्किंग" iconKey="parking">
              <p><Ph text={travel.parking} /></p>
            </Leg>
          </div>
        </div>

        <section id="stay" className="mt-20 scroll-mt-28" aria-labelledby="stay-h">
          <div className="text-center">
            <p className="font-deva text-xl text-terracotta">ठहराव</p>
            <h2 id="stay-h" className="text-4xl uppercase tracking-[0.06em]">Where to Stay</h2>
            <Divider className="mt-4" />
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {travel.stay.map((h, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <CardFrame className="h-full bg-ivory-deep/60 px-6 py-8 text-center">
                  <p className="font-display text-5xl text-gold/80">{["१", "२", "३"][i]}</p>
                  <h3 className="mt-2 text-2xl"><Ph text={h.name} /></h3>
                  <p className="mt-2 text-sm text-ink/70"><Ph text={h.note} /></p>
                </CardFrame>
              </Reveal>
            ))}
          </div>
          <p className="mt-10 text-center text-ink/75">
            Need help with travel or a room?{" "}
            {hasRsvp(side) && (
              <>
                Mention it on your{" "}
                <Link href={`/${side}/rsvp`} className="text-maroon underline decoration-gold underline-offset-4">RSVP</Link> or{" "}
              </>
            )}
            <Link href={`/${side}/contact`} className="text-maroon underline decoration-gold underline-offset-4">{hasRsvp(side) ? "contact the coordinator" : "Contact the coordinator"}</Link>.
          </p>
        </section>
      </div>
    </>
  );
}
