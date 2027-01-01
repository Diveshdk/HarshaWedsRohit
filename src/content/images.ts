/**
 * IMAGE MANIFEST
 * --------------------------------------------------------------
 * Every photograph on the site is referenced through this file.
 *
 * The "couple-*" entries are photographs of Harshita and Rohit shared
 * by the family (web copies made by scripts/photos/build.mjs).
 * All other entries are openly licensed placeholder photographs of
 * Rajasthan (Wikimedia Commons — see credits in image-credits.json
 * and on /credits). None of those show Harshita, Rohit or their families.
 *
 * TO REPLACE WITH REAL WEDDING PHOTOS:
 *   1. Put the new file in /public/images/wedding/ (any name).
 *   2. Change `src`, `width`, `height` and `alt` for the key below,
 *      and set `placeholder: false`.
 * Nothing else in the codebase needs to change.
 */
import credits from "./image-credits.json";
import { couplePhotos, type CouplePhoto } from "./couple";
import { shoots, type ShootKey } from "./shoots";
import { eventPhotos, type EventPhotoKey } from "./event-photos";

export type Credit = {
  title: string;
  artist: string;
  license: string;
  source: string;
};

export type SiteImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  placeholder: boolean;
  /** CSS object-position, so faces stay in frame when the photo is cropped */
  focus?: string;
  credit?: Credit;
};

const alts = {
  "thar-sunset": "Sunset over the dunes of the Thar desert",
  "thar-dunes": "Wind-rippled sand dunes of the Thar desert at golden hour",
  "amer-dusk": "Amer Fort silhouetted against a dusk sky",
  "amer-courtyard": "Sandstone courtyard and pavilion of Amer Fort, Jaipur",
  "hawa-mahal": "The honeycombed pink facade of Hawa Mahal, Jaipur",
  "patrika-gate": "Painted arches of Patrika Gate, Jaipur",
  "city-palace-courtyard": "Pink and ivory facade in the courtyard of City Palace, Jaipur",
  "mubarak-gate": "Carved gateway of Mubarak Mahal, City Palace, Jaipur",
  "city-palace-jaipur": "Courtyard of the City Palace, Jaipur",
  "lake-palace": "The Lake Palace floating on Lake Pichola, Udaipur",
  "udaipur-city-palace": "City Palace of Udaipur rising above Lake Pichola",
  mehrangarh: "Carved sandstone palace facade inside Mehrangarh Fort, Jodhpur",
  "mehrangarh-gate": "A tall arched gateway at Mehrangarh Fort",
  "jharokha-mehrangarh": "Projecting jharokha balconies at Mehrangarh Fort",
  "jharokha-carvings": "An intricately carved jharokha window in golden sandstone",
  "sheesh-mahal": "The garden courtyard before Sheesh Mahal, Amer Fort",
  "silver-art": "Mirror and silver inlay work inside Sheesh Mahal",
  "jaisalmer-balcony": "A curtained balcony looking out over Jaisalmer",
  "jaisalmer-fort": "The golden bastions of Jaisalmer Fort",
  marigold: "A heap of fresh orange marigold flowers",
  "marigold-2": "Strings of marigold garlands at a flower stall",
  diyas: "Four painted clay diyas, lit, seen from above",
  "diya-lamp": "Brass oil lamps with glowing flames",
  mehndi: "Hands decorated with intricate henna",
  "mehndi-2": "Henna-patterned hands resting on a green and gold sari",
  haldi: "A brass bowl of turmeric paste prepared for a haldi ceremony",
  kalbelia: "Rajasthani Kalbelia dancers twirling in black and mirror-work skirts",
  "kalbelia-2": "Kalbelia dancers performing with musicians",
  bandhani: "Blue and gold bandhani tie-dye textile",
  "bandhani-2": "Red bandhani fabric with fine dotted patterns",
  turban: "A vibrant multicoloured Rajasthani safa turban",
  "jag-mandir": "A traditional painting of Jag Mandir palace on the lake",
} as const;

type CoupleKey = `couple-${CouplePhoto}`;
export type ImageKey = keyof typeof alts | CoupleKey | ShootKey | "schedule-gate" | "venue-door" | EventPhotoKey;

type CreditEntry = Credit & { width: number; height: number };
const creditMap = credits as Record<string, CreditEntry>;

const placeholders = Object.fromEntries(
  (Object.keys(alts) as (keyof typeof alts)[]).map((key) => {
    const c = creditMap[key];
    return [
      key,
      {
        src: `/images/placeholders/${key}.jpg`,
        width: c?.width ?? 1600,
        height: c?.height ?? 1067,
        alt: alts[key],
        placeholder: true,
        credit: c
          ? { title: c.title, artist: c.artist, license: c.license, source: c.source }
          : undefined,
      } satisfies SiteImage,
    ];
  }),
) as Record<keyof typeof alts, SiteImage>;

const couple = Object.fromEntries(
  (Object.keys(couplePhotos) as CouplePhoto[]).map((key) => {
    const p = couplePhotos[key];
    const w = p.widths[p.widths.length - 1];
    return [`couple-${key}`, { src: `/images/couple/${key}-${w}.webp`, width: p.width, height: p.height, alt: p.alt, placeholder: false } satisfies SiteImage];
  }),
) as Record<CoupleKey, SiteImage>;

const shoot = Object.fromEntries(
  shoots.flatMap((s) => s.photos.map(({ key, src, width, height, alt }) => [key, { src, width, height, alt, placeholder: false } satisfies SiteImage])),
) as Record<ShootKey, SiteImage>;

/** shared by the family; the cover of the Schedule door */
const gate: SiteImage = {
  src: "/images/venue/entrance.jpg",
  width: 168,
  height: 299,
  alt: "A wedding entrance draped in fairy lights and framed with flowers",
  placeholder: false,
};

const event = Object.fromEntries(
  Object.entries(eventPhotos).map(([slug, [width, height, , alt]]) => [
    `event-${slug}`,
    { src: `/images/events/${slug === "ghritpaan" ? "ghee-pilai" : slug}.jpg`, width, height, alt, placeholder: false } satisfies SiteImage,
  ]),
) as Record<EventPhotoKey, SiteImage>;

/** Rani Khet, the cover of the Venue door */
const venueDoor: SiteImage = {
  src: "/images/venue/rani-khet.jpg",
  width: 287,
  height: 510,
  alt: "The open pavilion at Rani Khet",
  placeholder: false,
};

export const images: Record<ImageKey, SiteImage> = { ...placeholders, ...couple, ...shoot, ...event, "schedule-gate": gate, "venue-door": venueDoor };

const focus: Partial<Record<ImageKey, string>> = {
  "shoot-golden-3": "50% 65%",
  "shoot-lake-10": "50% 10%",
  "shoot-lake-14": "50% 25%",
  "shoot-sea-16": "50% 45%",
  "couple-piggyback": "50% 25%",
  "couple-meadow": "50% 55%",
  ...Object.fromEntries(Object.entries(eventPhotos).map(([slug, p]) => [`event-${slug}`, p[2]])),
};

export const img = (key: ImageKey): SiteImage => ({ ...images[key], focus: focus[key] });
