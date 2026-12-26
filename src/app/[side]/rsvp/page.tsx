import type { Metadata } from "next";
import { preview } from "@/lib/meta";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import { hasRsvp } from "@/content/wedding";
import { getSide, type SideProps } from "@/lib/side";
import RsvpForm from "./RsvpForm";

export const metadata: Metadata = { title: "RSVP", ...preview("rsvp") };

export default async function RsvpPage({ params }: SideProps) {
  if (!hasRsvp(await getSide(params))) notFound();
  return (
    <>
      <PageHero hindi="निमंत्रण" title="Will You Join Us?" kicker="Your reply">
        Your presence is the greatest blessing. Please let us know which celebrations you will be part of.
      </PageHero>
      <div className="px-4 sm:px-6">
        <RsvpForm />
      </div>
    </>
  );
}
