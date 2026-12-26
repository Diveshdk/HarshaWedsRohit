import type { Metadata } from "next";
import { preview } from "@/lib/meta";
import PageHero from "@/components/PageHero";
import { PortraitFrame } from "@/components/frames";
import { CardFrame, Divider, Lotus, Toran } from "@/components/ornaments";
import Reveal from "@/components/Reveal";
import { families } from "@/content/wedding";

export const metadata: Metadata = { title: "The Royal Court — Our Families", ...preview("royal-court") };

export default function RoyalCourtPage() {
  return (
    <>
      <PageHero hindi="परिवार" title="The Royal Court" kicker="The families">
        The people who raised them, blessed them, and brought them here. Two families — and from this wedding, one.
      </PageHero>

      <div className="mx-auto max-w-6xl space-y-24 px-4 sm:px-6">
        {families.map((f, fi) => (
          <section key={f.key} aria-labelledby={`fam-${f.key}`}>
            <Reveal>
              {/* the durbar hall banner */}
              <div className="relative mx-auto max-w-3xl">
                <Toran className="absolute inset-x-8 -top-5 z-10 h-12 w-[calc(100%-4rem)]" count={13} />
                <div className="relative overflow-hidden bg-maroon px-6 pb-10 pt-14 text-center text-ivory" style={{ clipPath: "url(#clip-cusped-low)" }}>
                  <div className="pointer-events-none absolute inset-0 opacity-40 jali-bg" />
                  <p className="relative font-deva text-2xl text-gold-soft">{f.hindi}</p>
                  <h2 id={`fam-${f.key}`} className="relative mt-1 text-4xl uppercase tracking-[0.1em] text-ivory sm:text-5xl">
                    {f.name}
                  </h2>
                  <p className="eyebrow relative mt-3 !text-gold-soft">{f.side}</p>
                  <p className="relative mx-auto mt-5 max-w-md text-ivory/80">
                    {f.home}
                  </p>
                </div>
              </div>
            </Reveal>

            <div className="mt-14 flex flex-wrap justify-center gap-y-12">
              {f.members.map((m, i) => (
                <Reveal key={m.relation} delay={(i % 3) * 0.08} className="w-1/2 px-3 sm:w-1/3">
                  <PortraitFrame
                    name={m.name}
                    relation={m.relation}
                    initial={m.initial}
                  />
                </Reveal>
              ))}
            </div>

            <Reveal className="mx-auto mt-16 max-w-4xl">
              <CardFrame className="bg-ivory-deep/60 px-6 py-10 sm:px-12">
                <div className="flex flex-wrap justify-center gap-x-12 gap-y-9 text-center font-deva">
                  {f.hosts.map((h) => (
                    <div key={h.title} className="max-w-sm">
                      <h3 className="font-deva text-xl font-normal text-terracotta">॥ {h.title} ॥</h3>
                      <p className="font-body text-sm text-ink/65">{h.meaning}</p>
                      <div className="mt-2 leading-relaxed text-ink/90">
                        {h.lines.map((l) => (
                          <p key={l}>{l}</p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                {f.note && (
                  <div className="mt-10 border-t border-gold/50 pt-6 text-center font-deva">
                    <h3 className="font-deva text-lg font-normal text-terracotta">{f.note.title}</h3>
                    <p className="mt-1 text-xl text-maroon">“{f.note.text}”</p>
                    <p className="mt-1 text-ink/70">— {f.note.from}</p>
                  </div>
                )}
              </CardFrame>
            </Reveal>

            {fi === 0 && (
              <div className="mt-24 flex flex-col items-center text-center" aria-hidden>
                <Divider />
                <p className="mt-6 font-display text-3xl italic text-maroon sm:text-4xl">Two families. Two traditions.</p>
                <Lotus className="my-4 h-6 w-10 text-gold" />
                <p className="font-display text-3xl italic text-maroon sm:text-4xl">One beautiful beginning.</p>
              </div>
            )}
          </section>
        ))}
      </div>
      <p className="mx-auto mt-16 max-w-lg px-4 text-center text-sm text-ink/55">
        Family photographs will be placed in these frames.
      </p>
    </>
  );
}
