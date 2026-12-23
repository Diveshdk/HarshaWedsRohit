/**
 * IMAGE MANIFEST
 * --------------------------------------------------------------
 * Every photograph on the site is referenced through this file.
 *
 * Right now the entries point to openly licensed placeholder
 * photographs of Rajasthan (Wikimedia Commons — see credits in
 * image-credits.json and on /credits). None of them show Harshita,
 * Rohit or their families.
 *
 * TO REPLACE WITH REAL WEDDING PHOTOS:
 *   1. Put the new file in /public/images/wedding/ (any name).
 *   2. Change `src`, `width`, `height` and `alt` for the key below,
 *      and set `placeholder: false`.
 * Nothing else in the codebase needs to change.
 */
import credits from "./image-credits.json";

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

export type ImageKey = keyof typeof alts;

type CreditEntry = Credit & { width: number; height: number };
const creditMap = credits as Record<string, CreditEntry>;

export const images = Object.fromEntries(
  (Object.keys(alts) as ImageKey[]).map((key) => {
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
) as Record<ImageKey, SiteImage>;

export const img = (key: ImageKey) => images[key];
