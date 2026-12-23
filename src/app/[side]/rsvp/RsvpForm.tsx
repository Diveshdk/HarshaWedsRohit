"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState, type FormEvent, type ReactNode } from "react";
import { rsvpFunctions } from "@/content/wedding";
import { timetableNote, trainsOn, type TrainStation } from "@/content/trains";
import { CardFrame, Diya, Divider } from "@/components/ornaments";

const field =
  "w-full border-0 border-b border-gold/70 bg-transparent px-1 py-2.5 text-[1.05rem] text-ink placeholder:text-ink/35 focus:border-maroon focus:outline-none focus:ring-0";

/** Expands and collapses a follow-up question. */
function Show({ when, children }: { when: boolean; children: ReactNode }) {
  return (
    <AnimatePresence initial={false}>
      {when && (
        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Label({ children, htmlFor }: { children: ReactNode; htmlFor?: string }) {
  return (
    <label htmlFor={htmlFor} className="eyebrow mb-1 block !text-[0.66rem]">
      {children}
    </label>
  );
}

function Choice({ name, value, checked, onChange, type = "radio", children }: { name: string; value: string; checked: boolean; onChange: () => void; type?: "radio" | "checkbox"; children: ReactNode }) {
  return (
    <label
      className={`flex cursor-pointer items-center gap-2 border px-3 py-2 text-sm transition-colors ${
        checked ? "border-maroon bg-maroon text-ivory" : "border-gold/60 text-maroon hover:border-maroon"
      }`}
    >
      <input type={type} name={name} value={value} checked={checked} onChange={onChange} className="sr-only" />
      <span className={`size-2 rotate-45 border ${checked ? "border-gold bg-gold" : "border-gold"}`} aria-hidden />
      {children}
    </label>
  );
}

function YesNo({ name, value, onChange, label }: { name: string; value: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <fieldset>
      <legend className="eyebrow mb-2 !text-[0.66rem]">{label}</legend>
      <div className="flex gap-2">
        <Choice name={name} value="yes" checked={value} onChange={() => onChange(true)}>
          Yes, please
        </Choice>
        <Choice name={name} value="no" checked={!value} onChange={() => onChange(false)}>
          No, thank you
        </Choice>
      </div>
    </fieldset>
  );
}

/** The reply is sealed into an envelope with a wax seal. */
function Sealed({ name, attending }: { name: string; attending: boolean }) {
  const reduce = useReducedMotion();
  const t = (d: number) => (reduce ? { duration: 0 } : { duration: 0.8, delay: d, ease: [0.6, 0, 0.3, 1] as const });
  return (
    <motion.div className="mx-auto flex max-w-lg flex-col items-center text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="relative h-56 w-80 [perspective:900px] sm:h-64 sm:w-96">
        {/* envelope body */}
        <div className="absolute inset-0 bg-[#e9d6b6] shadow-[0_24px_40px_-24px_rgba(48,32,24,.7)]" />
        {/* the letter sliding in */}
        <motion.div
          className="absolute inset-x-6 top-4 h-40 bg-ivory p-4"
          initial={{ y: -90 }}
          animate={{ y: 30 }}
          transition={t(0.1)}
        >
          <div className="h-full border border-gold/60 p-3">
            <p className="font-deva text-sm text-terracotta">शुभ विवाह</p>
            <p className="font-display text-lg text-maroon">{attending ? "Joyfully accepts" : "Sends warm wishes"}</p>
          </div>
        </motion.div>
        {/* front pocket */}
        <div className="absolute inset-0 bg-[#e3cca6] [clip-path:polygon(0_35%,50%_70%,100%_35%,100%_100%,0_100%)]" />
        <div className="absolute inset-0 bg-[#dcc29a] [clip-path:polygon(0_100%,50%_62%,100%_100%)]" />
        {/* flap folding shut */}
        <motion.div
          className="absolute inset-x-0 top-0 h-[62%] origin-top bg-[#d6b98c] [clip-path:polygon(0_0,100%_0,50%_100%)]"
          initial={{ rotateX: 180 }}
          animate={{ rotateX: 0 }}
          transition={t(0.9)}
          style={{ backfaceVisibility: "visible" }}
        />
        {/* wax seal */}
        <motion.div
          className="absolute left-1/2 top-[56%] flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-maroon text-ivory shadow-[0_3px_0_#3e1218,inset_0_0_0_4px_#6b2a2f]"
          initial={{ scale: reduce ? 1 : 2.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={reduce ? { duration: 0 } : { duration: 0.45, delay: 1.7, ease: [0.2, 0.8, 0.3, 1] }}
        >
          <span className="font-display text-xl font-semibold">H·R</span>
        </motion.div>
      </div>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduce ? 0 : 2.2, duration: 0.7 }}>
        <div className="mt-10 flex justify-center gap-6" aria-hidden>
          {[0, 1, 2].map((i) => (
            <Diya key={i} className="h-10 w-10" />
          ))}
        </div>
        <h2 className="mt-6 text-4xl sm:text-5xl">Thank you, {name.trim().split(" ")[0]}</h2>
        <p className="mt-4 font-display text-xl italic text-ink/80">
          {attending
            ? "Your reply has reached the palace. We cannot wait to celebrate with you."
            : "You will be missed — thank you for your blessings and good wishes."}
        </p>
        <Divider className="mt-8" />
      </motion.div>
    </motion.div>
  );
}

/* ---------- Travel ---------- */

type Mode = "" | "flight" | "train" | "road";
type Station = "" | TrainStation | "other";
type Leg = { mode: Mode; date: string; station: Station; train: string; trainNo: string; otherStation: string; clock: string };
const emptyLeg: Leg = { mode: "", date: "", station: "", train: "", trainNo: "", otherStation: "", clock: "" };
const OWN = "__own"; // "my train isn't in this list"

type LegCopy = {
  title: string;
  by: string;
  when: string;
  at: string;
  stationLabel: string;
  time: "arr" | "dep";
  dates: { iso: string; label: string }[];
  listed: string[];
  /** Ask the date and time for every way of travelling, not only trains. */
  everyMode?: boolean;
};

const ARRIVAL: LegCopy = {
  title: "Your arrival",
  by: "Travelling to Chandrapur by",
  when: "Arriving on",
  at: "Arriving at",
  stationLabel: "Arrival station",
  time: "arr",
  dates: [
    { iso: "2027-01-23", label: "Sat, 23 Jan" },
    { iso: "2027-01-24", label: "Sun, 24 Jan" },
    { iso: "2027-01-25", label: "Mon, 25 Jan" },
  ],
  listed: ["2027-01-23", "2027-01-24"],
  everyMode: true,
};

const RETURN: LegCopy = {
  title: "Your return",
  by: "Travelling back by",
  when: "Leaving on",
  at: "Leaving from",
  stationLabel: "Departure station",
  time: "dep",
  dates: [
    { iso: "2027-01-26", label: "Tue, 26 Jan" },
    { iso: "other", label: "Another day" },
  ],
  listed: ["2027-01-26"],
};

const MODES: { v: Mode; t: string }[] = [
  { v: "train", t: "Train" },
  { v: "flight", t: "Flight" },
  { v: "road", t: "By road" },
];

const STATIONS: { v: Station; t: string }[] = [
  { v: "chandrapur", t: "Chandrapur" },
  { v: "wardha", t: "Wardha" },
  { v: "other", t: "Other" },
];

/** True when the guest picks from our list rather than typing a train number. */
const usesList = (leg: Leg, c: LegCopy) =>
  leg.mode === "train" && c.listed.includes(leg.date) && (leg.station === "wardha" || leg.station === "chandrapur");

/** Whether we ask for the date at all, and whether we must ask the guest for a time. */
const asksDate = (leg: Leg, c: LegCopy) => leg.mode === "train" || (!!c.everyMode && leg.mode !== "");
const asksClock = (leg: Leg, c: LegCopy) => {
  if (!c.everyMode || !leg.date || !asksDate(leg, c)) return false;
  if (leg.mode !== "train") return true;
  // Trains picked from our list already carry their arrival time.
  const typed = !c.listed.includes(leg.date) || leg.station === "other";
  return typed || leg.train === OWN;
};

/** "15:30" → "3:30 PM" */
const twelveHour = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return hhmm;
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
};

function legError(leg: Leg, c: LegCopy): string | null {
  const what = c.time === "arr" ? "arrival" : "return";
  if (!asksDate(leg, c)) return null;
  if (!leg.date) return `Please choose your ${what} date.`;
  if (asksClock(leg, c) && !leg.clock) return "Please tell us what time you will arrive.";
  if (leg.mode !== "train") return null;
  if (c.listed.includes(leg.date) && !leg.station) return `Please choose your ${what} station.`;
  if (usesList(leg, c) && !leg.train) return `Please choose your ${what} train.`;
  if ((!usesList(leg, c) || leg.train === OWN) && !leg.trainNo.trim()) return `Please enter your ${what} train number.`;
  if (!usesList(leg, c) && !leg.otherStation.trim()) return `Please enter your ${what} station.`;
  return null;
}

/** Flattens a journey into plain text for the reply sheet. */
function legSummary(leg: Leg, c: LegCopy) {
  const day = c.dates.find((d) => d.iso === leg.date)?.label ?? "";
  const out = (hhmm: string, station = "", train = "") => ({ mode: leg.mode, day, time: hhmm ? twelveHour(hhmm) : "", station, train });
  if (!asksDate(leg, c)) return { mode: leg.mode, day: "", time: "", station: "", train: "" };
  const own = c.everyMode ? leg.clock : "";
  if (leg.mode !== "train") return out(own);
  if (usesList(leg, c)) {
    const station = leg.station === "wardha" ? "Wardha" : "Chandrapur";
    const t = trainsOn(leg.station as TrainStation, leg.date, c.time).find((x) => x.no === leg.train);
    if (!t) return out(own, station, leg.trainNo.trim());
    const train = `${t.no} ${t.from} → ${t.to}, ${c.time === "arr" ? "arrives" : "leaves"} ${t[c.time]}`;
    return out(c.everyMode ? t[c.time]! : "", station, train);
  }
  return out(own, leg.otherStation.trim(), leg.trainNo.trim());
}

function Journey({ copy: c, leg, onChange }: { copy: LegCopy; leg: Leg; onChange: (l: Leg) => void }) {
  const id = c.time;
  const set = (patch: Partial<Leg>) => onChange({ ...leg, ...patch });
  const list = usesList(leg, c) ? trainsOn(leg.station as TrainStation, leg.date, c.time) : [];
  const typed = leg.date && (!c.listed.includes(leg.date) || leg.station === "other");
  return (
    <fieldset className="border-t border-gold/40 pt-6">
      <legend className="sr-only">{c.title}</legend>
      <p className="font-display text-xl text-maroon">{c.title}</p>
      <div className="mt-4">
        <p className="eyebrow mb-2 !text-[0.66rem]">{c.by}</p>
        <div className="flex flex-wrap gap-2">
          {MODES.map((m) => (
            <Choice key={m.v} name={`${id}-mode`} value={m.v} checked={leg.mode === m.v} onChange={() => onChange({ ...emptyLeg, mode: m.v })}>
              {m.t}
            </Choice>
          ))}
        </div>
      </div>

      <Show when={asksDate(leg, c)}>
        <div className="mt-5">
          <p className="eyebrow mb-2 !text-[0.66rem]">{c.when}</p>
          <div className="flex flex-wrap gap-2">
            {c.dates.map((d) => (
              <Choice key={d.iso} name={`${id}-date`} value={d.iso} checked={leg.date === d.iso} onChange={() => set({ date: d.iso, train: "", trainNo: "" })}>
                {d.label}
              </Choice>
            ))}
          </div>
        </div>
      </Show>

      <Show when={leg.mode === "train"}>
        <Show when={c.listed.includes(leg.date)}>
          <div className="mt-5">
            <p className="eyebrow mb-2 !text-[0.66rem]">{c.at}</p>
            <div className="flex flex-wrap gap-2">
              {STATIONS.map((s) => (
                <Choice key={s.v} name={`${id}-station`} value={s.v} checked={leg.station === s.v} onChange={() => set({ station: s.v, train: "", trainNo: "", otherStation: "" })}>
                  {s.t}
                </Choice>
              ))}
            </div>
          </div>
        </Show>

        <Show when={list.length > 0}>
          <div className="mt-5">
            <Label htmlFor={`${id}-train`}>Your train</Label>
            <select id={`${id}-train`} className={field} value={leg.train} onChange={(e) => set({ train: e.target.value, trainNo: "" })}>
              <option value="">Choose your train…</option>
              {list.map((t) => (
                <option key={t.no} value={t.no}>
                  {t[c.time]} · {t.no} · {t.from} → {t.to}
                  {t.unreserved ? " (unreserved)" : ""}
                </option>
              ))}
              <option value={OWN}>My train isn’t in this list</option>
            </select>
            <p className="mt-1.5 text-xs text-ink/55">{timetableNote}</p>
          </div>
        </Show>

        <Show when={!!typed || leg.train === OWN}>
          <div className="mt-5 grid gap-6 sm:grid-cols-2">
            <div>
              <Label htmlFor={`${id}-no`}>Train number</Label>
              <input id={`${id}-no`} inputMode="numeric" className={field} value={leg.trainNo} onChange={(e) => set({ trainNo: e.target.value })} placeholder="e.g. 12139" />
            </div>
            {typed && (
              <div>
                <Label htmlFor={`${id}-st`}>{c.stationLabel}</Label>
                <input id={`${id}-st`} className={field} value={leg.otherStation} onChange={(e) => set({ otherStation: e.target.value })} placeholder="e.g. Nagpur" />
              </div>
            )}
          </div>
        </Show>
      </Show>

      <Show when={asksClock(leg, c)}>
        <div className="mt-5 max-w-xs">
          <Label htmlFor={`${id}-clock`}>{leg.mode === "train" ? "Train arrival time" : "Expected time of reaching Chandrapur"}</Label>
          <input id={`${id}-clock`} type="time" className={field} value={leg.clock} onChange={(e) => set({ clock: e.target.value })} />
        </div>
      </Show>
    </fieldset>
  );
}

export default function RsvpForm() {
  const [attending, setAttending] = useState(true);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [guests, setGuests] = useState(1);
  const [others, setOthers] = useState<string[]>([]);
  const [fns, setFns] = useState<string[]>(rsvpFunctions.map((e) => e.slug));
  const [accommodation, setAccommodation] = useState(false);
  const [arrival, setArrival] = useState<Leg>(emptyLeg);
  const [ret, setRet] = useState<Leg>(emptyLeg);
  const [message, setMessage] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState<string | null>(null);

  const changeGuests = (n: number) => {
    setGuests(n);
    setOthers((o) => Array.from({ length: n - 1 }, (_, i) => o[i] ?? ""));
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!name.trim()) return setError("Please tell us your name.");
    if (!/^[+\d][\d\s-]{6,}$/.test(phone.trim())) return setError("Please enter a valid phone number.");
    if (attending) {
      const missing = others.findIndex((o) => o.trim().split(/\s+/).length < 2);
      if (missing >= 0) return setError(`Please enter the full name of guest ${missing + 2}.`);
      if (fns.length === 0) return setError("Please choose at least one celebration.");
      const travelError = legError(arrival, ARRIVAL) ?? legError(ret, RETURN);
      if (travelError) return setError(travelError);
    }
    setState("sending");
    try {
      const a = legSummary(arrival, ARRIVAL);
      const r2 = legSummary(ret, RETURN);
      const r = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          attending: attending ? "yes" : "no",
          name,
          phone,
          guests: attending ? guests : 0,
          guestNames: attending ? others : [],
          functions: attending ? fns : [],
          accommodation: attending && accommodation,
          arrivalBy: attending ? a.mode : "",
          arrivalDate: attending ? a.day : "",
          arrivalTime: attending ? a.time : "",
          arrivalStation: attending ? a.station : "",
          arrivalTrain: attending ? a.train : "",
          returnBy: attending ? r2.mode : "",
          returnDate: attending ? r2.day : "",
          returnStation: attending ? r2.station : "",
          returnTrain: attending ? r2.train : "",
          message,
        }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) throw new Error(j.error || "Something went wrong — please try again.");
      setState("done");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setError((err as Error).message);
      setState("idle");
    }
  };

  return (
    <AnimatePresence mode="wait">
      {state === "done" ? (
        <Sealed key="sealed" name={name} attending={attending} />
      ) : (
        <motion.form key="form" onSubmit={submit} exit={{ opacity: 0, y: -20 }} noValidate className="mx-auto max-w-2xl">
          <CardFrame className="bg-ivory-deep/70 px-5 py-10 sm:px-12">
            <p className="mx-auto max-w-md text-balance text-center text-sm text-ink/75">
              Please send <span className="font-semibold text-maroon">only one reply per family or group</span>, including everyone travelling with you, so we can make the arrangements smoothly.
            </p>

            <fieldset className="mt-8">
              <legend className="sr-only">Will you attend?</legend>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { v: true, t: "Joyfully accepts", h: "सहर्ष स्वीकार" },
                  { v: false, t: "Regretfully declines", h: "सादर क्षमा" },
                ].map((o) => (
                  <label
                    key={o.t}
                    className={`cursor-pointer border px-3 py-4 text-center transition-colors ${
                      attending === o.v ? "border-maroon bg-maroon text-ivory" : "border-gold/60 text-maroon hover:border-maroon"
                    }`}
                  >
                    <input type="radio" name="attending" className="sr-only" checked={attending === o.v} onChange={() => setAttending(o.v)} />
                    <span className={`block font-deva text-sm ${attending === o.v ? "text-gold-soft" : "text-terracotta"}`}>{o.h}</span>
                    <span className="block font-display text-xl">{o.t}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div>
                <Label htmlFor="name">Your name</Label>
                <input id="name" className={field} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" required />
              </div>
              <div>
                <Label htmlFor="phone">Phone</Label>
                <input id="phone" type="tel" inputMode="tel" autoComplete="tel" className={field} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 …" required />
              </div>
            </div>

            <AnimatePresence initial={false}>
              {attending && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                  <div className="mt-8 grid gap-8">
                    <div>
                      <Label htmlFor="guests">People in your family or group (including you)</Label>
                      <select id="guests" className={field} value={guests} onChange={(e) => changeGuests(Number(e.target.value))}>
                        {Array.from({ length: 8 }, (_, i) => i + 1).map((n) => (
                          <option key={n} value={n}>
                            {n} {n === 1 ? "person" : "people"}
                          </option>
                        ))}
                      </select>
                      {others.length > 0 && (
                        <div className="mt-5 grid gap-5 sm:grid-cols-2">
                          {others.map((o, i) => (
                            <div key={i}>
                              <Label htmlFor={`guest-${i + 2}`}>Guest {i + 2} · full name</Label>
                              <input
                                id={`guest-${i + 2}`}
                                className={field}
                                autoComplete="off"
                                value={o}
                                onChange={(e) => setOthers((all) => all.map((x, j) => (j === i ? e.target.value : x)))}
                                placeholder="First and last name"
                              />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    <fieldset>
                      <legend className="eyebrow mb-2 !text-[0.66rem]">Functions attending</legend>
                      <div className="flex flex-wrap gap-2">
                        {rsvpFunctions.map((ev) => (
                          <Choice
                            key={ev.slug}
                            type="checkbox"
                            name="functions"
                            value={ev.slug}
                            checked={fns.includes(ev.slug)}
                            onChange={() => setFns((f) => (f.includes(ev.slug) ? f.filter((x) => x !== ev.slug) : [...f, ev.slug]))}
                          >
                            {ev.name}
                          </Choice>
                        ))}
                      </div>
                    </fieldset>
                    <YesNo name="accommodation" label="Accommodation required?" value={accommodation} onChange={setAccommodation} />
                    <Journey copy={ARRIVAL} leg={arrival} onChange={setArrival} />
                    <Journey copy={RETURN} leg={ret} onChange={setRet} />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-8">
              <Label htmlFor="message">A message for Harshita &amp; Rohit</Label>
              <textarea id="message" rows={4} className={`${field} resize-y`} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Your blessings, wishes, or anything we should know…" />
            </div>

            {error && (
              <p role="alert" className="mt-6 border-l-2 border-terracotta bg-ivory px-4 py-2 text-sm text-terracotta">
                {error}
              </p>
            )}

            <div className="mt-10 text-center">
              <button
                type="submit"
                disabled={state === "sending"}
                className="bg-maroon px-10 py-4 text-sm font-semibold uppercase tracking-[0.3em] text-ivory transition-colors hover:bg-maroon-deep disabled:opacity-60"
              >
                {state === "sending" ? "Sending…" : attending ? "I shall attend" : "Send my wishes"}
              </button>
            </div>
          </CardFrame>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
