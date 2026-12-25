"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { couple, doors, guestSides, siteTitle, type GuestSide } from "@/content/wedding";
import { cuspedArchPath } from "@/lib/arch";
import { Lotus, Toran } from "../ornaments";
import Scene from "./Scene";

/* The palace gate in the 1600×1000 scene: the point the camera walks toward. */
const VANISH = { x: 800, y: 612 };

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const span = (p: number, a: number, b: number) => clamp((p - a) / (b - a));

const WOOD: Record<GuestSide, string> = { bride: "#6b1f2a", groom: "#274438" };

function Leaf({ side, wood, open }: { side: "left" | "right"; wood: string; open: boolean }) {
  const left = side === "left";
  const turn = open
    ? left ? "[transform:rotateY(-102deg)]" : "[transform:rotateY(102deg)]"
    : left
      ? "group-hover:[transform:rotateY(-16deg)] group-focus-visible:[transform:rotateY(-16deg)]"
      : "group-hover:[transform:rotateY(16deg)] group-focus-visible:[transform:rotateY(16deg)]";
  return (
    <div
      className={`absolute inset-y-0 w-[50.5%] transition-transform duration-[900ms] ease-[cubic-bezier(.6,0,.25,1)] ${left ? "left-0 origin-left" : "right-0 origin-right"} ${turn}`}
      style={{ backgroundColor: wood }}
    >
      {/* brass studs, carved panels, iron straps */}
      <div
        className="absolute inset-0 opacity-70"
        style={{ backgroundImage: "radial-gradient(circle, #cfa658 0 1.5px, transparent 2px)", backgroundSize: "16px 16px", backgroundPosition: "8px 8px" }}
      />
      <div className="absolute inset-x-[14%] bottom-[7%] top-[68%] border border-gold-soft/80" style={{ backgroundColor: wood }} />
      <div className="absolute inset-x-[14%] bottom-[38%] top-[36%] border border-gold-soft/80" style={{ backgroundColor: wood }} />
      <div className="absolute inset-x-0 top-[31%] h-1 bg-black/45" />
      <div className="absolute inset-x-0 top-[64%] h-1 bg-black/45" />
      <span className={`absolute top-[47%] size-3.5 rounded-full border-2 border-[#d9b468] sm:size-4 ${left ? "right-1.5" : "left-1.5"}`} />
      <div className={`absolute inset-y-0 w-px bg-black/60 ${left ? "right-0" : "left-0"}`} />
    </div>
  );
}

function Door({ side, open, onEnter }: { side: GuestSide; open: boolean; onEnter: (side: GuestSide, e: MouseEvent<HTMLAnchorElement>) => void }) {
  const d = doors[side];
  return (
    <Link href={`/${side}`} onClick={(e) => onEnter(side, e)} className="group relative flex flex-col items-center text-center outline-offset-8">
      <div data-door className="relative h-[calc(var(--door)*1.6)] w-[var(--door)]">
        <div className="absolute inset-0 bg-[#c98f5c]" style={{ clipPath: "url(#clip-cusped)" }} />
        <div className="absolute inset-[2.5%] bg-[#eacb9b]" style={{ clipPath: "url(#clip-cusped)" }} />
        <div className="absolute inset-[5%] bottom-0 overflow-hidden bg-umber [perspective:900px]" style={{ clipPath: "url(#clip-cusped)" }}>
          {/* through the doorway: Harshita and Rohit, walking into the light */}
          {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized WebP (scripts/photos/build.mjs) */}
          <img
            src="/images/couple/golden-field-720.webp"
            alt=""
            loading="lazy"
            decoding="async"
            draggable={false}
            className="absolute inset-0 size-full object-cover object-[42%_62%]"
          />
          <Leaf side="left" wood={WOOD[side]} open={open} />
          <Leaf side="right" wood={WOOD[side]} open={open} />
        </div>
        <svg viewBox="0 0 1 1" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 size-full" aria-hidden>
          <path d={cuspedArchPath(1, 1, 0.36, 4)} fill="none" stroke="#7a3f22" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        </svg>
        <Toran className="pointer-events-none absolute -top-[3%] left-[-4%] h-[13%] w-[108%]" count={11} />
        <div className="absolute inset-x-[-7%] -bottom-1.5 h-2 bg-[#a8693c]" aria-hidden />
      </div>
      <div className="mt-4 w-full border border-gold bg-maroon px-2 py-2 text-ivory shadow-[inset_0_0_0_3px_#5a1e25,inset_0_0_0_4px_rgba(205,178,122,.5)] transition-colors group-hover:bg-maroon-deep sm:py-3 short:mt-3 short:py-1">
        <span className="block font-deva text-[clamp(1.25rem,3.4svh,1.9rem)] leading-tight text-gold-soft">{d.hindi}</span>
        <span className="block font-display text-[clamp(1.05rem,2.6svh,1.5rem)] font-semibold leading-tight">{d.name}</span>
        <span className="mt-0.5 block text-[0.68rem] font-medium uppercase tracking-[0.14em] text-ivory/80 short:hidden">{d.side}</span>
      </div>
    </Link>
  );
}

/**
 * The front of the site: one short scroll up the desert road to the palace wall,
 * then two doors. Only transforms and opacity of finished pictures ever change.
 */
export default function Entrance() {
  const router = useRouter();
  const root = useRef<HTMLElement>(null);
  const desert = useRef<HTMLDivElement>(null);
  const gate = useRef<HTMLDivElement>(null);
  const court = useRef<HTMLDivElement>(null);
  const entering = useRef(false);
  const [chosen, setChosen] = useState<GuestSide | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = root.current!;
    const pick = (sel: string) => r.querySelector<HTMLElement>(sel)!;
    const layers = { back: pick(".d-back"), palace: pick(".d-palace"), road: pick(".d-road"), fore: pick(".d-fore"), dust: pick(".dust"), intro: pick(".intro") };
    let raf = 0;
    let last = -1;

    const draw = () => {
      raf = 0;
      if (entering.current) return;
      const max = r.offsetHeight - window.innerHeight;
      const p = clamp(window.scrollY / (max * 0.94));
      if (p === last) return;
      last = p;
      const walk = span(p, 0, 0.8);
      const near = walk * walk;
      layers.back.style.transform = `scale(${1 + walk * 0.08})`;
      layers.palace.style.transform = `scale(${1 + near * 1.6})`;
      layers.road.style.transform = `scale(${1 + near * 2})`;
      layers.fore.style.transform = `scale(${1 + near * 4})`;
      layers.intro.style.opacity = String(1 - span(p, 0.08, 0.35));
      layers.intro.style.visibility = p > 0.35 ? "hidden" : "visible";
      const arrive = span(p, 0.52, 0.58);
      // the wall appears behind the dust, so the two scenes never show through each other
      layers.dust.style.opacity = String(span(p, 0.3, 0.52) * (1 - span(p, 0.6, 0.9)));
      const g = gate.current!;
      g.style.opacity = String(arrive);
      g.style.visibility = arrive > 0 ? "visible" : "hidden";
      g.style.transform = `scale(${0.9 + 0.1 * span(p, 0.5, 1)})`;
      desert.current!.style.visibility = arrive === 1 ? "hidden" : "visible";
    };
    const request = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const measure = () => {
      const W = r.clientWidth;
      const H = desert.current!.clientHeight;
      const s = Math.max(W / 1600, H / 1000);
      const origin = `${W / 2 + (VANISH.x - 800) * s}px ${H / 2 + (VANISH.y - 500) * s}px`;
      for (const el of [layers.back, layers.palace, layers.road, layers.fore]) el.style.transformOrigin = origin;
      last = -1;
      request();
    };
    measure();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", measure);
    };
  }, []);

  /* the chosen door swings open and you walk through it into the light */
  useEffect(() => {
    if (!chosen) return;
    const g = gate.current!;
    const box = g.getBoundingClientRect();
    const door = g.querySelector(`a[href="/${chosen}"] [data-door]`)!.getBoundingClientRect();
    g.style.transformOrigin = `${door.left + door.width / 2 - box.left}px ${door.top + door.height * 0.6 - box.top}px`;
    const anims = [
      g.animate({ transform: ["scale(1)", "scale(4.5)"] }, { duration: 1000, delay: 500, easing: "cubic-bezier(.6,0,.6,1)", fill: "forwards" }),
      court.current!.animate({ opacity: [0, 1] }, { duration: 380, delay: 1080, easing: "ease-out", fill: "both" }),
    ];
    const t = setTimeout(() => {
      router.push(`/${chosen}`);
    }, 1500);
    return () => {
      clearTimeout(t);
      anims.forEach((a) => a.cancel());
    };
  }, [chosen, router]);

  const enter = (side: GuestSide, e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    e.preventDefault();
    if (entering.current) return;
    entering.current = true;
    setChosen(side);
  };

  return (
    <section ref={root} className="relative h-[calc(100lvh+85svh)] bg-umber motion-reduce:h-[100svh]" aria-label="The palace entrance">
      {/* links to /#doors land here, at the end of the walk */}
      <span id="doors" className="absolute bottom-0" aria-hidden />
      <div className="sticky top-0 h-[100lvh] overflow-hidden motion-reduce:h-[100svh]">
        <div ref={desert} className="absolute inset-0 motion-reduce:hidden">
          <div className="d-back absolute inset-0 will-change-transform"><Scene name="desert-back" priority /></div>
          <div className="d-palace absolute inset-0 will-change-transform"><Scene name="desert-palace" priority /></div>
          <div className="d-road absolute inset-0 will-change-transform"><Scene name="desert-road" priority /></div>
          <div className="d-fore absolute inset-0 will-change-transform"><Scene name="desert-fore" /></div>
        </div>

        <div className="intro absolute inset-x-0 top-0 z-10 h-[100svh] text-center text-ivory motion-reduce:hidden">
          <div className="px-6 pt-[9svh]">
            <h1 className="font-display text-[clamp(3.4rem,min(17vw,15svh),7.5rem)] font-semibold leading-none tracking-[0.08em] text-ivory">{siteTitle}</h1>
            <p className="mt-2 font-display text-2xl text-[#f8e2b8] sm:text-3xl">
              {couple.bride.first} <span aria-label="and">♡</span> {couple.groom.first}
            </p>
            <p className="mt-3 font-display text-lg italic sm:text-xl short:hidden">An invitation awaits beyond the palace gates</p>
          </div>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: root.current!.offsetHeight, behavior: "smooth" })}
            className="absolute inset-x-0 bottom-6 mx-auto flex w-fit items-center gap-3 border border-gold-soft/70 bg-maroon px-6 py-3 text-sm font-semibold tracking-[0.08em] text-ivory transition-colors hover:bg-maroon-deep sm:bottom-8"
          >
            Walk to the doors
            <span className="block text-gold-soft" style={{ animation: "cue 2s ease-in-out infinite" }} aria-hidden>↓</span>
          </button>
        </div>

        <div
          className="dust pointer-events-none absolute inset-0 z-[25] opacity-0 will-change-[opacity] motion-reduce:hidden"
          style={{ background: "radial-gradient(ellipse at 50% 70%, #f3d2a0 0%, #e8b478 45%, #be7850 100%)" }}
        />

        {/* the palace wall and its two doors */}
        <div
          ref={gate}
          className="invisible absolute inset-0 z-20 opacity-0 will-change-transform motion-reduce:visible motion-reduce:opacity-100"
        >
          <div className="absolute inset-[-7%]"><Scene name="gate-wall" /></div>
          <div className="relative flex h-[100svh] flex-col items-center px-3 pb-[3svh] pt-[2.5svh]">
            <p className="font-display text-[clamp(1.5rem,4.4svh,2.4rem)] font-semibold leading-none tracking-[0.14em] text-ivory [text-shadow:0_1px_8px_rgba(48,20,20,.9)] short:hidden">
              {siteTitle}
            </p>
            <div className="my-auto flex flex-col items-center gap-[clamp(0.9rem,4svh,2.6rem)] pt-2">
              <div className="border border-gold bg-maroon px-6 py-3 text-center text-ivory shadow-[inset_0_0_0_3px_#5a1e25,inset_0_0_0_4px_rgba(205,178,122,.5)] sm:px-12 sm:py-4 short:flex short:items-center short:gap-4 short:py-1.5">
                <Lotus className="mx-auto mb-1 h-5 w-9 text-gold-soft short:hidden" />
                <p className="font-deva text-[clamp(1rem,2.5svh,1.3rem)] text-gold-soft">पधारो म्हारे देस</p>
                <h2 className="text-[clamp(1.3rem,4svh,2.3rem)] text-ivory">Which door is yours?</h2>
              </div>
              <div className="relative grid grid-cols-2 gap-[clamp(0.9rem,5vw,5rem)] [--door:min(41vw,28svh,290px)]">
                {/* the stone terrace the doors stand on */}
                <div
                  className="absolute left-1/2 top-[calc(var(--door)*1.6)] h-[100lvh] w-[130vw] -translate-x-1/2 border-t-[6px] border-[#e6c592]"
                  style={{ background: "linear-gradient(180deg, #8f5c36 0, #b98856 10px, #c99a68 26%, #a97446 60%)" }}
                  aria-hidden
                />
                {guestSides.map((s) => (
                  <Door key={s} side={s} open={chosen === s} onEnter={enter} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* golden light through the open door; the next page lifts out of it */}
        <div
          ref={court}
          className="pointer-events-none absolute inset-0 z-30 opacity-0"
          style={{ background: "radial-gradient(ellipse at 50% 60%, #fffaf1 0%, #fff3df 55%, #f6dfb8 100%)" }}
        />
      </div>
    </section>
  );
}
