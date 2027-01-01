import type { Metadata } from "next";
import { preview } from "@/lib/meta";
import PageHero from "@/components/PageHero";
import ActionLink, { mapsUrl } from "@/components/ActionLink";
import { CardFrame, Divider, Lotus, Ph } from "@/components/ornaments";
import Reveal from "@/components/Reveal";
import { contactsFor, isPlaceholder, venueFor } from "@/content/wedding";
import { getSide, type SideProps } from "@/lib/side";

export const metadata: Metadata = { title: "Contact", ...preview("contact") };

const digits = (v: string) => v.replace(/[^\d+]/g, "");

export default async function ContactPage({ params }: SideProps) {
  const side = await getSide(params);
  const venue = venueFor(side);
  const contacts = contactsFor(side);
  return (
    <>
      <PageHero hindi="संपर्क" title="The Royal Courtyard" kicker="Contact">
        For anything at all — travel, timings or simply to send your blessings — we are here.
      </PageHero>

      <div className="mx-auto grid max-w-5xl gap-6 px-4 sm:grid-cols-2 sm:px-6">
        {contacts.map((c, i) => (
          <Reveal key={c.name} delay={(i % 2) * 0.08}>
            <CardFrame className="h-full bg-ivory-deep/60 px-6 py-9 text-center">
              <p className="eyebrow">{c.role}</p>
              <h2 className="mt-3 text-3xl">
                <Ph text={c.name} />
              </h2>
              {c.note && <p className="mt-2 text-sm text-ink/65">{c.note}</p>}
              <p className="mt-3 text-ink/80">
                <Ph text={c.phone} />
                {c.email && (
                  <>
                    <span className="mx-2 text-gold">◆</span>
                    <Ph text={c.email} />
                  </>
                )}
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-2">
                <ActionLink href={`tel:${digits(c.phone)}`} value={c.phone}>
                  Call
                </ActionLink>
                <ActionLink href={`https://wa.me/${digits(c.whatsapp).replace("+", "")}`} value={c.whatsapp} external>
                  WhatsApp
                </ActionLink>
                {c.email && (
                  <ActionLink href={`mailto:${c.email}`} value={c.email}>
                    Email
                  </ActionLink>
                )}
              </div>
            </CardFrame>
          </Reveal>
        ))}
        <Reveal delay={0.08} className="sm:col-span-2">
          <CardFrame className="h-full bg-maroon px-6 py-9 text-center text-ivory" tone="gold">
            <p className="eyebrow !text-gold-soft">Venue</p>
            <h2 className="mt-3 text-3xl text-ivory">
              <Ph text={venue.name} />
            </h2>
            <p className="mt-3 text-ivory/80">
              <Ph text={venue.address} />, <Ph text={venue.city} />
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              <ActionLink href={venue.mapQuery ? mapsUrl(venue.mapQuery) : "#"} value={venue.mapQuery} external className="!border-gold !text-ivory hover:!bg-gold hover:!text-maroon-deep">
                Get directions
              </ActionLink>
              {!isPlaceholder(venue.phone) && (
                <ActionLink href={`tel:${digits(venue.phone)}`} value={venue.phone} className="!border-gold !text-ivory hover:!bg-gold hover:!text-maroon-deep">
                  Call
                </ActionLink>
              )}
            </div>
          </CardFrame>
        </Reveal>
      </div>

      <Reveal className="mx-auto mt-24 max-w-xl px-4 text-center">
        <Lotus className="mx-auto h-8 w-14 text-gold" />
        <p className="mt-6 font-display text-4xl italic text-maroon sm:text-5xl">“We cannot wait to celebrate with you.”</p>
        <p className="mt-4 font-display text-2xl text-terracotta">— Harshita &amp; Rohit</p>
        <Divider className="mt-8" />
      </Reveal>
    </>
  );
}
