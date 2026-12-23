"use client";

import { motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { cuspedArchPath } from "@/lib/arch";
import { rooms } from "@/content/routes";
import { CardFrame, Divider, Lotus } from "./ornaments";

type Kind = "doorway" | "jharokha" | "curtains" | "card" | "none";

const kindFor = (path: string): Kind => {
  if (path === "/") return "none";
  if (path.startsWith("/gallery")) return "jharokha";
  if (path.startsWith("/royal-court") || path.startsWith("/story") || path.startsWith("/dress-code")) return "curtains";
  if (path.startsWith("/schedule") || path.startsWith("/rsvp") || path.startsWith("/faq") || path.startsWith("/contact")) return "card";
  if (path.startsWith("/credits")) return "none";
  return "doorway";
};

const titleFor = (path: string) => {
  const r = rooms.find((r) => path.startsWith(r.href));
  if (r) return { title: r.title, hindi: r.hindi };
  if (path.startsWith("/rsvp")) return { title: "Will You Join Us?", hindi: "निमंत्रण" };
  if (path.startsWith("/faq")) return { title: "Your Questions", hindi: "प्रश्न" };
  if (path.startsWith("/contact")) return { title: "The Royal Courtyard", hindi: "संपर्क" };
  return { title: "The Palace", hindi: "स्वागतम्" };
};

const EASE = [0.7, 0, 0.25, 1] as const;

// a first load or a reload never plays a transition
let firstLoad = true;

function DoorLeaf({ side }: { side: "left" | "right" }) {
  return (
    <motion.div
      className="absolute inset-y-0 w-1/2 overflow-hidden bg-maroon"
      style={{ [side]: 0, transformOrigin: side === "left" ? "left center" : "right center" } as React.CSSProperties}
      initial={{ x: 0 }}
      animate={{ x: side === "left" ? "-101%" : "101%" }}
      transition={{ duration: 0.75, ease: EASE, delay: 0.28 }}
    >
      <div className="absolute inset-0 opacity-40 jali-bg" />
      {/* carved panels */}
      <div className={`absolute inset-y-[8%] ${side === "left" ? "left-[12%] right-[8%]" : "left-[8%] right-[12%]"} flex flex-col gap-[3%]`}>
        <div className="relative flex-[1.4] border border-gold/60" style={{ clipPath: "url(#clip-cusped-low)" }}>
          <div className="absolute inset-3 border border-gold/30" style={{ clipPath: "url(#clip-cusped-low)" }} />
        </div>
        <div className="flex-1 border border-gold/60" />
      </div>
      {/* brass studs */}
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage: "radial-gradient(circle, #b08a45 0 2px, transparent 2.5px)",
          backgroundSize: "44px 44px",
          backgroundPosition: "22px 22px",
          maskImage: "linear-gradient(to right, black 0 9%, transparent 9% 91%, black 91%)",
        }}
      />
      <div className={`absolute inset-y-0 w-[3px] bg-gold/70 ${side === "left" ? "right-0" : "left-0"}`} />
    </motion.div>
  );
}

function Doorway({ label }: { label: { title: string; hindi: string } }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-[60]" aria-hidden>
      <DoorLeaf side="left" />
      <DoorLeaf side="right" />
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center text-ivory"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.25, delay: 0.2 }}
      >
        <span className="font-deva text-2xl text-gold-soft">{label.hindi}</span>
        <span className="mt-1 font-display text-3xl">{label.title}</span>
      </motion.div>
    </div>
  );
}

/** A sandstone wall with one window; you lean in until the window is all you see. */
function Jharokha() {
  const hole = cuspedArchPath(200, 260, 0.36, 4);
  return (
    <motion.svg
      className="pointer-events-none fixed inset-0 z-[60] size-full will-change-transform"
      viewBox="0 0 1000 1000"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
      initial={{ scale: 1, opacity: 1 }}
      animate={{ scale: 14, opacity: 0 }}
      transition={{ scale: { duration: 0.85, ease: [0.55, 0, 0.3, 1], delay: 0.1 }, opacity: { duration: 0.2, delay: 0.75 } }}
    >
      <g transform="translate(400 370)">
        <path d={`M-900 -900H1100V1200H-900Z ${hole}`} fillRule="evenodd" fill="#d0a577" />
        <path d={hole} fill="none" stroke="#a4492f" strokeWidth="5" />
      </g>
    </motion.svg>
  );
}

function Curtains() {
  const fabric: React.CSSProperties = {
    backgroundImage:
      "repeating-linear-gradient(90deg, #4a161c 0 10px, #5a1e25 10px 26px, #6b2a2f 26px 34px, #5a1e25 34px 48px)",
  };
  return (
    <div className="pointer-events-none fixed inset-0 z-[60] overflow-hidden" aria-hidden>
      {(["left", "right"] as const).map((side) => (
        <motion.div
          key={side}
          className="absolute inset-y-0 w-[52%]"
          style={{ ...fabric, [side]: 0, transformOrigin: side === "left" ? "left top" : "right top" }}
          initial={{ x: 0, skewX: 0 }}
          animate={{ x: side === "left" ? "-102%" : "102%", skewX: side === "left" ? 6 : -6 }}
          transition={{ duration: 0.85, ease: EASE, delay: 0.25 }}
        >
          <div className={`absolute inset-y-0 w-2 bg-gold/80 ${side === "left" ? "right-0" : "left-0"}`} />
        </motion.div>
      ))}
      {/* valance with scalloped hem and tassels */}
      <motion.div
        className="absolute inset-x-0 top-0 h-24"
        initial={{ y: 0 }}
        animate={{ y: "-110%" }}
        transition={{ duration: 0.6, ease: EASE, delay: 0.55 }}
      >
        <svg viewBox="0 0 1000 100" preserveAspectRatio="none" className="size-full">
          <path
            d={`M0 0H1000V60${Array.from({ length: 10 }, (_, i) => `Q${1000 - i * 100 - 50} 100 ${1000 - (i + 1) * 100} 60`).join("")}Z`}
            fill="#3e1218"
          />
          <path
            d={`M0 60${Array.from({ length: 10 }, (_, i) => `Q${i * 100 + 50} 100 ${(i + 1) * 100} 60`).join("")}`}
            fill="none"
            stroke="#b08a45"
            strokeWidth="3"
          />
        </svg>
      </motion.div>
    </div>
  );
}

function Card({ label }: { label: { title: string; hindi: string } }) {
  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-[60] flex items-center justify-center bg-ivory-deep"
      style={{ transformOrigin: "50% 0%", transformPerspective: 1200 }}
      initial={{ y: 0, rotateX: 0 }}
      animate={{ y: "-105%", rotateX: 12 }}
      transition={{ duration: 0.7, ease: EASE, delay: 0.35 }}
      aria-hidden
    >
      <CardFrame className="absolute inset-4 sm:inset-8" tone="maroon">
        <div />
      </CardFrame>
      <div className="text-center">
        <Lotus className="mx-auto h-7 w-12 text-gold" />
        <div className="mt-3 font-deva text-2xl text-terracotta">{label.hindi}</div>
        <div className="mt-1 font-display text-4xl text-maroon">{label.title}</div>
        <Divider className="mt-4" />
      </div>
    </motion.div>
  );
}

export default function RoomTransition({ children }: { children: ReactNode }) {
  // "/bride/venue" → "/venue"; the courtyard itself is "/"
  const pathname = usePathname().replace(/^\/(bride|groom)/, "") || "/";
  const reduce = useReducedMotion();
  const [play] = useState(() => !firstLoad);
  const [done, setDone] = useState(false);

  useEffect(() => {
    firstLoad = false;
    const t = setTimeout(() => setDone(true), 1300);
    return () => clearTimeout(t);
  }, []);

  const kind = play && !reduce ? kindFor(pathname) : "none";
  const label = titleFor(pathname);

  return (
    <>
      {kind !== "none" && !done && (
        <>
          {kind === "doorway" && <Doorway label={label} />}
          {kind === "jharokha" && <Jharokha />}
          {kind === "curtains" && <Curtains />}
          {kind === "card" && <Card label={label} />}
        </>
      )}
      <motion.div
        initial={kind === "none" ? false : { opacity: 0.4 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        {children}
      </motion.div>
    </>
  );
}
