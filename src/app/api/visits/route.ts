import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

/**
 * Visitor count ("footfall"), kept by the same Google Apps Script as the RSVPs
 * (scripts/google-sheet/rsvp.gs). GET reads the total; POST adds one visitor.
 * Answers { visitors: null } if the Sheet script isn't set up or is an older version.
 */
async function ask(visit: "hit" | "count") {
  const hook = process.env.RSVP_WEBHOOK_URL;
  if (!hook) return null;
  try {
    const url = new URL(hook);
    url.searchParams.set("visit", visit);
    const r = await fetch(url, visit === "count" ? { next: { revalidate: 60 } } : { cache: "no-store" });
    const j = await r.json();
    return typeof j?.visitors === "number" ? j.visitors : null;
  } catch {
    return null;
  }
}

export async function GET() {
  return NextResponse.json({ visitors: await ask("count") });
}

export async function POST() {
  return NextResponse.json({ visitors: await ask("hit") });
}
