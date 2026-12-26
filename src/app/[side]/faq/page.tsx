import type { Metadata } from "next";
import { preview } from "@/lib/meta";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { faqsFor } from "@/content/wedding";
import { getSide, type SideProps } from "@/lib/side";
import Accordion from "./Accordion";

export const metadata: Metadata = { title: "FAQ", ...preview("faq") };

export default async function FaqPage({ params }: SideProps) {
  const side = await getSide(params);
  return (
    <>
      <PageHero hindi="प्रश्न" title={<span className="normal-case tracking-normal">A few things our guests may wonder…</span>} kicker="Frequently asked" />
      <div className="px-4 sm:px-6">
        <Accordion faqs={faqsFor(side)} base={`/${side}`} />
        <p className="mt-14 text-center text-ink/70">
          Still wondering? <Link href={`/${side}/contact`} className="text-maroon underline decoration-gold underline-offset-4">Reach out to us</Link>.
        </p>
      </div>
    </>
  );
}
