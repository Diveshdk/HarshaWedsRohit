"use client";

const SEEN = "rohar-visited";
let pending: Promise<number | null> | null = null;

/**
 * Counts this browser once (first visit ever) and returns the total.
 * Shared by every caller on the page, so a visit is never counted twice.
 */
export function visits(): Promise<number | null> {
  if (pending) return pending;
  let first = false;
  try {
    first = !localStorage.getItem(SEEN);
  } catch {}
  pending = fetch("/api/visits", { method: first ? "POST" : "GET" })
    .then((r) => r.json())
    .then((j: { visitors: number | null }) => {
      if (first && typeof j.visitors === "number") {
        try {
          localStorage.setItem(SEEN, "1");
        } catch {}
      }
      return j.visitors;
    })
    .catch(() => null);
  return pending;
}
