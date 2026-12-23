import Link from "next/link";
import PageHero from "@/components/PageHero";

export default function NotFound() {
  return (
    <main id="main" className="pb-24">
      <PageHero hindi="मार्ग भटक गए?" title="A Room Not Found" kicker="Lost in the palace">
        This corridor leads nowhere — let us take you back to the courtyard.
      </PageHero>
      <div className="text-center">
        <Link href="/#doors" className="bg-maroon px-6 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-ivory hover:bg-maroon-deep">
          Return to the palace
        </Link>
      </div>
    </main>
  );
}
