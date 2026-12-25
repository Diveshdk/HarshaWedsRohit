"use client";

import { useEffect, useState } from "react";
import { visits } from "@/lib/visits";

/** Counts the visit wherever it is mounted; shows the total only when `show` is set. */
export default function VisitCounter({ show = false, className = "" }: { show?: boolean; className?: string }) {
  const [n, setN] = useState<number | null>(null);
  useEffect(() => {
    let live = true;
    visits().then((v) => live && setN(v));
    return () => {
      live = false;
    };
  }, []);
  if (!show || n === null) return null;
  return (
    <p className={className}>
      <span className="font-display text-lg text-gold-soft">{n.toLocaleString("en-IN")}</span>{" "}
      {n === 1 ? "guest has" : "guests have"} visited the palace
    </p>
  );
}
