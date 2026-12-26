import type { Metadata } from "next";
import { preview } from "@/lib/meta";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { Divider } from "@/components/ornaments";
import Reveal from "@/components/Reveal";
import { hasRsvp } from "@/content/wedding";
import { getSide, type SideProps } from "@/lib/side";
import StoryChapters from "./StoryChapters";

export const metadata: Metadata = { title: "Their Story", ...preview("story") };

export default async function StoryPage({ params }: SideProps) {
  const side = await getSide(params);
  return (
    <>
      <PageHero hindi="हमारी कहानी" title="Their Story" kicker="A room in the palace">
        Two paths. One meeting. Two families. One promise. Forever.
      </PageHero>
      <StoryChapters />
      <Reveal className="mx-auto mt-10 max-w-xl px-4 text-center">
        <Divider />
        <p className="mt-8 font-display text-3xl italic text-maroon">…and the next chapter begins with you.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href={`/${side}/timeline`} className="border border-maroon px-6 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-maroon hover:bg-maroon hover:text-ivory">
            Walk the timeline
          </Link>
          {hasRsvp(side) && (
            <Link href={`/${side}/rsvp`} className="bg-maroon px-6 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-ivory hover:bg-maroon-deep">
              RSVP
            </Link>
          )}
        </div>
      </Reveal>
    </>
  );
}
