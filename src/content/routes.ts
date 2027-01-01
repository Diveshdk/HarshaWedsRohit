import type { ImageKey } from "./images";

export type Room = {
  href: string;
  label: string;
  title: string;
  hindi: string;
  line: string;
  /** no photo: the doorway stays plain */
  image?: ImageKey;
  /** shown with a lock and cannot be opened */
  locked?: boolean;
};

/** The rooms of the palace — used by the navigation and the home doors. */
export const rooms: Room[] = [
  { href: "/story", label: "Story", title: "Their Story", hindi: "कहानी", line: "Two paths, one promise", image: "jaisalmer-balcony", locked: true },
  { href: "/timeline", label: "Timeline", title: "The Journey", hindi: "यात्रा", line: "From first meeting to forever", image: "jharokha-mehrangarh" },
  { href: "/schedule", label: "Schedule", title: "The Schedule", hindi: "कार्यक्रम", line: "Two days, hour by hour", image: "schedule-gate" },
  { href: "/gallery", label: "Gallery", title: "Memories", hindi: "यादें", line: "Moments, framed", image: "couple-meadow" },
  { href: "/royal-court", label: "Families", title: "The Royal Court", hindi: "परिवार", line: "Kankani & Bajaj", image: "patrika-gate" },
  { href: "/venue", label: "Venue", title: "The Palace", hindi: "स्थान", line: "Where we gather", image: "venue-door" },
  { href: "/travel", label: "Travel", title: "The Journey Here", hindi: "सफ़र", line: "Air, rail & road", image: "jaisalmer-fort" },
  { href: "/dress-code", label: "Dress Code", title: "What to Wear", hindi: "पोशाक", line: "Colours of each celebration", image: "bandhani", locked: true },
];

export const utilityLinks = [
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export const navLinks: { href: string; label: string; locked?: boolean }[] = [
  { href: "/", label: "Home" },
  ...rooms.map(({ href, label, locked }) => ({ href, label, locked })),
  ...utilityLinks,
];

export const isLocked = (href: string) => rooms.some((r) => r.href === href && r.locked);
