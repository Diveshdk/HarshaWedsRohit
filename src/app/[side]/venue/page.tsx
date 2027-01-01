import type { Metadata } from "next";
import Image from "next/image";
import { preview } from "@/lib/meta";
import PageHero from "@/components/PageHero";
import { CardFrame, Divider, Ph } from "@/components/ornaments";
import ActionLink, { mapsUrl } from "@/components/ActionLink";
import Reveal from "@/components/Reveal";
import { isPlaceholder, places, venueFor } from "@/content/wedding";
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
  const venue = venueFor(side);
  const mapReady = !!venue.mapQuery;
  return (
    <>
      <PageHero hindi="स्थान" title="The Palace" kicker="Where we gather" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* address card */}
        <Reveal className="mx-auto max-w-2xl">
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
              {!isPlaceholder(venue.phone) && (
                <ActionLink href={`tel:${venue.phone.replace(/\s/g, "")}`} value={venue.phone}>
                  Call the venue
                </ActionLink>
              )}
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
            <ul className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
              {[
                { p: places.lawn, photo: { src: "/images/venue/stage.jpg", alt: "A wedding stage with white flower arches, chandeliers and a white sofa", focus: "50% 50%" }, what: "The bride’s Pithi and Vinayak Sthapana on 24 January, and the varmala, reception and pheras on 25 January." },
                { p: places.ranikhet, photo: { src: "/images/venue/rani-khet.jpg", alt: "The open pavilion at Rani Khet", focus: "50% 42%" }, what: "The Sangeet Sandhya on 24 January and the Carnival on 25 January." },
                { p: places.mandir, photo: { src: "/images/events/nikasi.jpg", alt: "The golden towers of Shri Balaji Mandir", focus: "70% 40%" }, what: "The bride’s Ghritpaan and Mayra, and the groom’s side ceremonies, on 24 January. The baraat sets out from here on 25 January." },
              ]
                // the guest’s own venue comes first
                .sort((a, b) => Number(b.p.name === venue.name) - Number(a.p.name === venue.name))
                .map(({ p, what, photo }) => (
                <li key={p.name} className="border border-gold/60 bg-ivory-deep/60 px-6 py-6 text-center">
                  {photo && (
                    <div className="relative mb-6 aspect-[4/3] w-full">
                      <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 768px) 90vw, 300px" className="object-cover" style={{ objectPosition: photo.focus }} />
                    </div>
                  )}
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
        <section className={`mt-20 grid gap-10 ${isPlaceholder(venue.directions) ? "mx-auto max-w-2xl" : "md:grid-cols-2"}`} aria-label="Venue details">
          {!isPlaceholder(venue.directions) && (
            <Block title="Directions" hindi="मार्ग">
              {venue.directions}
            </Block>
          )}
          <Block title="Nearby landmarks" hindi="आसपास">
            <ul className="space-y-1">
              {venue.landmarks.map((l) => (
                <li key={l} className="relative pl-4 before:absolute before:left-0 before:top-[0.6em] before:size-1.5 before:rotate-45 before:bg-gold">
                  <Ph text={l} />
                </li>
              ))}
            </ul>
          </Block>
        </section>
      </div>
    </>
  );
}
