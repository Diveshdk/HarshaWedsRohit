import type { Metadata } from "next";
import { preview } from "@/lib/meta";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { milestonesBySide } from "@/content/wedding";
import Corridor from "./Corridor";
import { getSide, type SideProps } from "@/lib/side";

export const metadata: Metadata = { title: "The Wedding Journey", ...preview("timeline") };

export default async function TimelinePage({ params }: SideProps) {
  const side = await getSide(params);
  const milestones = milestonesBySide[side];
  return (
    <>
      <PageHero hindi="यात्रा" title="The Journey" kicker="A corridor of rooms">
        Walk the palace corridor — each doorway opens onto a moment, from the very beginning to the beginning of forever.
      </PageHero>
      <nav aria-label="Rooms in this corridor" className="mx-auto -mt-4 mb-6 max-w-4xl px-4">
        <ul className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-maroon/70">
          {milestones.map((m, i) => (
            <li key={m.key} className="flex items-center gap-4">
              {i > 0 && <span className="text-gold" aria-hidden>◆</span>}
              <a href={`#${m.key}`} className="hover:text-terracotta">{m.title}</a>
            </li>
          ))}
        </ul>
      </nav>
      <Corridor side={side} milestones={milestones} />
      <div className="mt-16 text-center">
        <Link href={`/${side}/schedule`} className="bg-maroon px-6 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-ivory hover:bg-maroon-deep">
          See the full schedule
        </Link>
      </div>
    </>
  );
}
