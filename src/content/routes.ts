import type { ImageKey } from "./images";

export type Room = {
  href: string;
  label: string;
  title: string;
  hindi: string;
  line: string;
  image: ImageKey;
};

/** The rooms of the palace — used by the navigation and the home doors. */
export const rooms: Room[] = [
  { href: "/story", label: "Story", title: "Their Story", hindi: "कहानी", line: "Two paths, one promise", image: "jaisalmer-balcony" },
  { href: "/timeline", label: "Timeline", title: "The Journey", hindi: "यात्रा", line: "From first meeting to forever", image: "jharokha-mehrangarh" },
  { href: "/schedule", label: "Schedule", title: "The Schedule", hindi: "कार्यक्रम", line: "Two days, hour by hour", image: "diyas" },
  { href: "/gallery", label: "Gallery", title: "Memories", hindi: "यादें", line: "Moments, framed", image: "hawa-mahal" },
  { href: "/royal-court", label: "Families", title: "The Royal Court", hindi: "परिवार", line: "Kankani & Bajaj", image: "mubarak-gate" },
  { href: "/venue", label: "Venue", title: "The Palace", hindi: "स्थान", line: "Where we gather", image: "city-palace-courtyard" },
  { href: "/travel", label: "Travel", title: "The Journey Here", hindi: "सफ़र", line: "Air, rail, road & stay", image: "jaisalmer-fort" },
  { href: "/dress-code", label: "Dress Code", title: "What to Wear", hindi: "पोशाक", line: "Colours of each celebration", image: "bandhani" },
];

export const utilityLinks = [
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export const navLinks = [{ href: "/", label: "Home" }, ...rooms.map(({ href, label }) => ({ href, label })), ...utilityLinks];
