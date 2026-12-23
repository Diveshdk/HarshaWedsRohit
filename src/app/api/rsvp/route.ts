import { NextResponse } from "next/server";
import { rsvpFunctions } from "@/content/wedding";

/**
 * RSVP endpoint.
 * - Validates the reply.
 * - If RSVP_WEBHOOK_URL is set (the Google Sheet web app from
 *   scripts/google-sheet/rsvp.gs, including its ?key=…), the reply is added as a row there.
 * - Otherwise it is printed to the server log (fine for local testing only).
 */
type Rsvp = {
  attending: "yes" | "no";
  name: string;
  phone: string;
  guests: number;
  /** Full names of everyone else in the party (guests − 1 of them). */
  guestNames: string[];
  functions: string[];
  accommodation: boolean;
  arrivalBy: string;
  arrivalDate: string;
  arrivalTime: string;
  arrivalStation: string;
  arrivalTrain: string;
  returnBy: string;
  returnDate: string;
  returnStation: string;
  returnTrain: string;
  message: string;
};

const MODES = ["", "train", "flight", "road"];
const mode = (v: unknown) => (typeof v === "string" && MODES.includes(v) ? v : "");

const clean = (v: unknown, max = 500) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  const rsvp: Rsvp = {
    attending: body.attending === "no" ? "no" : "yes",
    name: clean(body.name, 120),
    phone: clean(body.phone, 30),
    guests: Math.min(20, Math.max(0, Number(body.guests) || 0)),
    guestNames: Array.isArray(body.guestNames) ? body.guestNames.map((n) => clean(n, 120)).slice(0, 19) : [],
    functions: Array.isArray(body.functions) ? body.functions.map((f) => clean(f, 40)).slice(0, 10) : [],
    accommodation: body.accommodation === true,
    arrivalBy: mode(body.arrivalBy),
    arrivalDate: clean(body.arrivalDate, 30),
    arrivalTime: clean(body.arrivalTime, 12),
    arrivalStation: clean(body.arrivalStation, 80),
    arrivalTrain: clean(body.arrivalTrain, 160),
    returnBy: mode(body.returnBy),
    returnDate: clean(body.returnDate, 30),
    returnStation: clean(body.returnStation, 80),
    returnTrain: clean(body.returnTrain, 160),
    message: clean(body.message, 1000),
  };

  if (!rsvp.name) return NextResponse.json({ ok: false, error: "Please tell us your name." }, { status: 422 });
  if (!/^[+\d][\d\s-]{6,}$/.test(rsvp.phone)) return NextResponse.json({ ok: false, error: "Please enter a valid phone number." }, { status: 422 });

  if (rsvp.attending === "yes" && (rsvp.guestNames.length !== Math.max(0, rsvp.guests - 1) || rsvp.guestNames.some((n) => !n)))
    return NextResponse.json({ ok: false, error: "Please enter the full name of every guest." }, { status: 422 });

  // One spreadsheet row, in plain words (see scripts/google-sheet/rsvp.gs for the columns).
  const yes = (b: boolean) => (b ? "Yes" : "No");
  const cap = (m: string) => m.charAt(0).toUpperCase() + m.slice(1);
  const record = {
    receivedAt: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" }),
    attending: rsvp.attending === "yes" ? "Attending" : "Not attending",
    name: rsvp.name,
    phone: rsvp.phone,
    guests: rsvp.guests,
    guestNames: rsvp.guestNames.join(", "),
    functions: rsvp.functions.map((slug) => rsvpFunctions.find((f) => f.slug === slug)?.name.split(" · ")[0] ?? slug).join(", "),
    accommodation: rsvp.attending === "yes" ? yes(rsvp.accommodation) : "",
    travel: "", // question removed; the Sheet keeps its (now empty) column so the columns stay aligned
    arrivalBy: cap(rsvp.arrivalBy),
    // Older copies of the Sheet script have no time column, so they read the time from here…
    arrivalDate: [rsvp.arrivalDate, rsvp.arrivalTime].filter(Boolean).join(", "),
    // …while the current script puts these two in separate columns.
    arrivalDay: rsvp.arrivalDate,
    arrivalTime: rsvp.arrivalTime,
    arrivalStation: rsvp.arrivalStation,
    arrivalTrain: rsvp.arrivalTrain,
    returnBy: cap(rsvp.returnBy),
    returnDate: rsvp.returnDate,
    returnStation: rsvp.returnStation,
    returnTrain: rsvp.returnTrain,
    message: rsvp.message,
  };
  const hook = process.env.RSVP_WEBHOOK_URL;
  if (hook) {
    try {
      const r = await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(record) });
      // Apps Script answers 200 even when the script fails, so insist on its own "ok".
      const reply = await r.json().catch(() => null);
      if (!r.ok || !reply?.ok) throw new Error(`Sheet did not confirm the row (${r.status}) ${reply?.error ?? ""}`);
    } catch (e) {
      console.error("RSVP webhook failed", e);
      return NextResponse.json({ ok: false, error: "We couldn’t save your reply just now — please try again or contact us." }, { status: 502 });
    }
  } else {
    console.log("[RSVP]", JSON.stringify(record));
  }
  return NextResponse.json({ ok: true });
}
