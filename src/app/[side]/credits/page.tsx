import type { Metadata } from "next";
import { preview } from "@/lib/meta";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import { images } from "@/content/images";

export const metadata: Metadata = { title: "Photo credits", robots: { index: false }, ...preview("credits") };

export default function CreditsPage() {
  const list = Object.entries(images).filter(([, im]) => im.placeholder && im.credit);
  return (
    <>
      <PageHero hindi="आभार" title="Photo Credits" kicker="With thanks">
        The photographs of Rajasthan on this site are temporary placeholders, used under their open licences from Wikimedia Commons. They do not depict
        the couple or their families.
      </PageHero>
      <ul className="mx-auto grid max-w-5xl grid-cols-1 gap-4 px-4 sm:grid-cols-2 sm:px-6">
        {list.map(([key, im]) => (
          <li key={key} className="flex min-w-0 gap-4 border-b border-gold/40 pb-4">
            <Image src={im.src} alt="" width={96} height={72} className="h-[72px] w-24 shrink-0 object-cover" />
            <div className="min-w-0 text-sm">
              <a href={im.credit!.source} target="_blank" rel="noopener noreferrer" className="break-words font-semibold text-maroon underline decoration-gold underline-offset-2">
                {im.credit!.title}
              </a>
              <p className="truncate text-ink/70">{im.credit!.artist}</p>
              <p className="text-ink/60">{im.credit!.license}</p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
