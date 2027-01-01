/**
 * Everything the site assistant is allowed to know, built from content/wedding.ts.
 * Phone numbers are deliberately left out (the free AI tier may use what it is sent),
 * and so is anything still written as a [PLACEHOLDER].
 */
import {
  contactsFor, couple, daysBySide, dressCodesFor, eventsFor, families, faqsFor,
  hasRsvp, isPlaceholder, places, sights, travel, venueFor, wedding, type GuestSide,
} from "@/content/wedding";

const known = (v: string) => (isPlaceholder(v) ? null : v);
const lines = (list: (string | null | undefined | false)[]) => list.filter(Boolean).join("\n");

export function knowledgeFor(side: GuestSide) {
  const venue = venueFor(side);
  return lines([
    `Couple: ${couple.bride.full} (bride; ${couple.bride.parents}) and ${couple.groom.full} (groom; ${couple.groom.parents}).`,
    `Wedding: ${wedding.date}, celebrations ${wedding.dateRange}, ${wedding.city}.`,
    `This guest is on the ${side}'s side.`,
    "\n## Days",
    ...daysBySide[side].map((d) => `${d.date}: ${d.theme}`),
    "\n## Functions (all times IST)",
    ...eventsFor(side).map((e) =>
      lines([
        `- ${e.name} (${e.hindi}): ${daysBySide[side].find((d) => d.day === e.day)?.date}, ${e.time}${e.timeNote ? ` (${e.timeNote})` : ""}, at ${e.location ?? `${e.place.name}, ${e.place.address}`}. ${e.description}${e.dressCode ? ` Dress: ${e.dressCode}.` : ""}`,
      ]),
    ),
    "\n## Places",
    ...Object.values(places).map((p) => `${p.name}: ${p.address}`),
    ...venue.landmarks.map((l) => `Landmark: ${l}`),
    "\n## Travel",
    `Airport: ${travel.air.airport}, ${travel.air.distance}.`,
    `Railway station: ${travel.train.station}.`,
    ...travel.road.from.map((r) => known(r.city) && known(r.time) && `By road from ${r.city}: ${r.time}`),
    "\n## Places to visit (on the Travel page)",
    ...sights.map((p) => `- ${p.name}: ${p.note}`),
    "\n## Dress guide",
    ...dressCodesFor(side).map((d) => `${d.event}: ${d.mood}. Women: ${d.women} Men: ${d.men}`),
    "\n## Families",
    ...families.map((f) => `${f.name} (${f.side}, ${f.home}): ${f.members.map((m) => `${m.name} - ${m.relation}`).join("; ")}`),
    "\n## Common questions",
    ...faqsFor(side).map((q) => `Q: ${q.q}\nA: ${q.a}`),
    "\n## Who to call (numbers are on the Contact page)",
    ...contactsFor(side).map((c) => known(c.name) && `${c.role}: ${c.name}`),
    hasRsvp(side) ? "\nRSVP: use the RSVP page on this website." : "",
    "\n## Website pages",
    `/${side}/schedule, /${side}/venue (maps), /${side}/travel, /${side}/royal-court (families), /${side}/contact (phone numbers)`,
  ]);
}
