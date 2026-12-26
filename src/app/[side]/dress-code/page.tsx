import type { Metadata } from "next";
import { preview } from "@/lib/meta";
import PageHero from "@/components/PageHero";
import { ArchPhoto } from "@/components/frames";
import { Divider, Ph } from "@/components/ornaments";
import Reveal from "@/components/Reveal";
import { dressCodesFor } from "@/content/wedding";
import { getSide, type SideProps } from "@/lib/side";

export const metadata: Metadata = { title: "Dress Code", ...preview("dress-code") };

/** A folded fabric swatch with bandhani dots — the palette, as cloth. */
function Swatch({ name, hex }: { name: string; hex: string }) {
  return (
    <figure className="flex flex-col items-center">
      <div
        className="relative h-20 w-14 shadow-[0_8px_14px_-10px_rgba(48,32,24,.6)] sm:h-24 sm:w-16"
        style={{
          backgroundColor: hex,
          backgroundImage: "radial-gradient(circle, rgba(255,250,235,.55) 0 1.2px, transparent 1.8px)",
          backgroundSize: "9px 9px",
          clipPath: "polygon(0 0, 100% 0, 100% 86%, 50% 100%, 0 86%)",
        }}
      >
        <div className="absolute inset-x-0 top-2 h-1 bg-gold/70" />
      </div>
      <figcaption className="mt-2 text-center text-[0.68rem] font-semibold uppercase leading-tight tracking-[0.12em] text-ink/70">{name}</figcaption>
    </figure>
  );
}

export default async function DressCodePage({ params }: SideProps) {
  const dressCodes = dressCodesFor(await getSide(params));
  return (
    <>
      <PageHero hindi="पोशाक" title="What Shall You Wear?" kicker="The colours of each celebration">
        {dressCodes.length > 1 && "Each function has its own mood. "}Here is a little guidance — comfort comes first, and colour is always welcome.
      </PageHero>

      <div className="mx-auto max-w-6xl space-y-24 px-4 sm:px-6">
        {dressCodes.map((d, i) => (
          <section key={d.event} className="grid items-center gap-10 md:grid-cols-2 md:gap-16" aria-labelledby={`dc-${i}`}>
            <Reveal className={i % 2 ? "md:order-2" : ""}>
              <ArchPhoto image={d.image} shape={i % 2 ? "jharokha" : "cusped"} className="mx-auto aspect-[4/5] w-full max-w-[400px]" sizes="400px" />
            </Reveal>
            <Reveal delay={0.1}>
              <p className="font-deva text-2xl text-terracotta">{d.hindi}</p>
              <h2 id={`dc-${i}`} className="mt-1 text-5xl uppercase tracking-[0.05em]">
                {d.event}
              </h2>
              <p className="mt-2 font-display text-2xl italic text-ink/80">{d.mood}</p>
              <div className="mt-8 flex flex-wrap gap-4">
                {d.palette.map((p) => (
                  <Swatch key={p.name} {...p} />
                ))}
              </div>
              <dl className="mt-8 space-y-4">
                <div className="border-l-2 border-gold pl-4">
                  <dt className="eyebrow !text-[0.65rem]">For her</dt>
                  <dd className="mt-1 text-ink/80">{d.women}</dd>
                </div>
                <div className="border-l-2 border-gold pl-4">
                  <dt className="eyebrow !text-[0.65rem]">For him</dt>
                  <dd className="mt-1 text-ink/80">{d.men}</dd>
                </div>
              </dl>
            </Reveal>
          </section>
        ))}
      </div>
      <div className="mx-auto mt-20 max-w-xl px-4 text-center">
        <Divider />
        <p className="mt-6 text-ink/70">
          Comfortable footwear is wise for the outdoor functions. <Ph text="[ANY ADDITIONAL DRESS NOTES FROM THE FAMILIES]" />
        </p>
      </div>
    </>
  );
}
