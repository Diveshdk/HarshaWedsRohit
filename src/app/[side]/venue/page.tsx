import type { Metadata } from "next";
import { preview } from "@/lib/meta";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { ArchPhoto } from "@/components/frames";
import { CardFrame, Divider, Ph } from "@/components/ornaments";
import ActionLink, { mapsUrl } from "@/components/ActionLink";
import Reveal from "@/components/Reveal";
import { places, venue } from "@/content/wedding";
import { getSide, type SideProps } from "@/lib/side";

export const metadata: Metadata = { title: "The Venue", ...preview("venue") };

function Block({ title, hindi, children }: { title: string; hindi: string; children: React.ReactNode }) {
  return (
    <Reveal className="border-t border-gold/50 pt-6">
      <p className="font-deva text-lg text-terracotta">{hindi}</p>
      <h3 className="mt-1 text-3xl">{title}</h3>
      <div className="mt-3 text-ink/80">{children}</div>
    </Reveal>
  );
}

export default async function VenuePage({ params }: SideProps) {
  const side = await getSide(params);
  const mapReady = !!venue.mapQuery;
  return (
    <>
      <PageHero hindi="स्थान" title="The Palace" kicker="Where we gather" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* the arcade of venue photographs */}
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {venue.gallery.map((k, i) => (
            <Reveal key={k} delay={i * 0.08}>
              <ArchPhoto image={k} className="aspect-[3/4] w-full" sizes="(max-width: 1024px) 45vw, 280px" priority={i < 2} />
            </Reveal>
          ))}
        </div>
        <p className="mt-3 text-center text-xs text-ink/50">Placeholder photographs of Rajasthani palaces — venue photographs to follow.</p>

        {/* address card */}
        <Reveal className="mx-auto mt-16 max-w-2xl">
          <CardFrame className="bg-ivory-deep/70 px-6 py-10 text-center sm:px-12">
            <p className="eyebrow">The venue</p>
            <h2 className="mt-3 text-4xl sm:text-5xl">
              <Ph text={venue.name} />
            </h2>
            <p className="mt-3 text-lg">
              <Ph text={venue.address} />, <Ph text={venue.city} />
            </p>
            <Divider className="my-6" />
            <div className="flex flex-wrap justify-center gap-3">
              <ActionLink href={venue.mapQuery ? mapsUrl(venue.mapQuery) : "#"} value={venue.mapQuery} variant="solid" external>
                Get directions
              </ActionLink>
              <ActionLink href={`tel:${venue.phone.replace(/\s/g, "")}`} value={venue.phone}>
                Call the venue
              </ActionLink>
            </div>
          </CardFrame>
        </Reveal>

        {/* map */}
        <section className="mt-20" aria-labelledby="map-h">
          <h2 id="map-h" className="text-center text-4xl uppercase tracking-[0.06em]">
            Find your way
          </h2>
          <Divider className="mt-4" />
          <div className="mt-10">
            <ul className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2">
              {[
                { p: places.lawn, what: "The Sangeet and the bride’s side ceremonies on 24 January, and the Carnival, varmala, reception and pheras on 25 January." },
                { p: places.mandir, what: "The groom’s side ceremonies on 24 January. The baraat sets out from here on 25 January." },
              ].map(({ p, what }) => (
                <li key={p.name} className="border border-gold/60 bg-ivory-deep/60 px-6 py-8 text-center">
                  <p className="font-deva text-lg text-terracotta">{p.hindi}</p>
                  <h3 className="mt-1 text-3xl">{p.name}</h3>
                  <p className="mt-1 text-ink/80">{p.address}</p>
                  <p className="mx-auto mb-5 mt-3 max-w-xs text-ink/70">{what}</p>
                  <ActionLink href={mapsUrl(p.mapQuery)} external>
                    Open in Maps
                  </ActionLink>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative mt-12 aspect-[16/9] w-full overflow-hidden bg-sand-light sm:aspect-[21/9]">
            <div className="pointer-events-none absolute inset-2 z-10 border border-gold/60" />
            {mapReady ? (
              <iframe
                title="Map to the venue"
                src={`https://www.google.com/maps?q=${encodeURIComponent(venue.mapQuery!)}&output=embed`}
                className="size-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <div className="flex size-full flex-col items-center justify-center p-6 text-center jali-bg">
                <p className="font-display text-2xl text-maroon">The live map will appear here</p>
                <p className="mt-2 max-w-sm text-sm text-ink/60">
                  Once the venue is confirmed, set <code className="text-terracotta">venue.mapQuery</code> in the content file.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* practical details */}
        <section className="mt-20 grid gap-10 md:grid-cols-2" aria-label="Venue details">
          <Block title="Directions" hindi="मार्ग">
            <Ph text={venue.directions} />
          </Block>
          <Block title="Parking" hindi="पार्किंग">
            <Ph text={venue.parking} />
          </Block>
          <Block title="Nearby landmarks" hindi="आसपास">
            <ul className="space-y-1">
              {venue.landmarks.map((l) => (
                <li key={l} className="relative pl-4 before:absolute before:left-0 before:top-[0.6em] before:size-1.5 before:rotate-45 before:bg-gold">
                  <Ph text={l} />
                </li>
              ))}
            </ul>
          </Block>
          <Block title="Accommodation" hindi="ठहराव">
            <Ph text={venue.accommodation} />{" "}
            <Link href={`/${side}/travel#stay`} className="text-maroon underline decoration-gold underline-offset-4">
              Recommended hotels →
            </Link>
          </Block>
        </section>
      </div>
    </>
  );
}
