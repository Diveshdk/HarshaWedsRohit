"use client";

import type { WeddingEvent } from "@/content/wedding";

const stamp = (iso: string) => new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

/** Downloads an .ics file — enabled once the event's isoStart is filled in. */
export default function CalendarButton({ event }: { event: WeddingEvent }) {
  const ready = !!event.isoStart;
  const download = () => {
    if (!event.isoStart) return;
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Harshita & Rohit//Wedding//EN",
      "BEGIN:VEVENT",
      `UID:${event.slug}@harshita-rohit-wedding`,
      `DTSTAMP:${stamp(new Date().toISOString())}`,
      `DTSTART:${stamp(event.isoStart)}`,
      ...(event.isoEnd ? [`DTEND:${stamp(event.isoEnd)}`] : []),
      `SUMMARY:${event.name} · Harshita & Rohit`,
      `LOCATION:${`${event.place.name}, ${event.place.address}`.replace(/,/g, "\\,")}`,
      ...(event.dressCode ? [`DESCRIPTION:Dress code: ${event.dressCode.replace(/,/g, "\\,")}`] : []),
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");
    const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `${event.slug}.ics`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  return (
    <button
      type="button"
      onClick={download}
      disabled={!ready}
      title={ready ? "Add to your calendar" : "Calendar invite available once the time is confirmed"}
      className="inline-flex items-center gap-2 border border-maroon/70 px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-maroon transition-colors hover:bg-maroon hover:text-ivory disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:bg-transparent disabled:hover:text-maroon"
    >
      Add to calendar
    </button>
  );
}
