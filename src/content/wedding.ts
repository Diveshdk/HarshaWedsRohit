/**
 * WEDDING CONTENT
 * --------------------------------------------------------------
 * All wedding details live in this one file.
 * Anything written in [SQUARE BRACKETS] is a placeholder that has
 * not been confirmed yet — the site renders these with a dashed
 * underline so they are easy to spot. Replace them with real
 * details and they will render normally.
 *
 * For calendar buttons and maps, fill in `isoStart` / `isoEnd`
 * (e.g. "2027-02-14T18:00:00+05:30") and `venue.mapQuery`.
 */
import type { ImageKey } from "./images";

export const isPlaceholder = (v?: string | null) => !v || /\[[^\]]+\]/.test(v);

/** Shown in the header, footer and browser tab. */
export const siteTitle = "ROHAR";

export const couple = {
  bride: {
    first: "Harshita",
    last: "Kankani",
    full: "Harshita Kankani",
    family: "Kankani",
    parents: "Daughter of Smt. Kavita & Shri Giriraj Kankani, Mumbai",
  },
  groom: {
    first: "Rohit",
    last: "Bajaj",
    full: "Rohit Bajaj",
    family: "Bajaj",
    parents: "Son of Smt. Seemadevi & Shri Manishkumarji Bajaj, Chandrapur",
  },
  monogram: "H ♡ R",
};

/* Dates, times and names below come from the two printed patrikas
   (Kankani and Bajaj families). */
export const wedding = {
  date: "Monday, 25 January 2027",
  dateRange: "24 – 25 January 2027",
  city: "Chandrapur",
  invitationLine: "With the blessings of our families, we invite you to celebrate with us.",
};

export type Place = { name: string; hindi: string; address: string; mapQuery: string };

export const places = {
  lawn: {
    name: "Imperial Lawn",
    hindi: "इम्पीरियल लॉन",
    address: "Datala Road, Chandrapur, Maharashtra",
    mapQuery: "Imperial Lawn, Datala Road, Chandrapur, Maharashtra",
  },
  mandir: {
    name: "Shri Balaji Mandir",
    hindi: "श्री बालाजी मंदिर",
    address: "Datala Road, Chandrapur, Maharashtra",
    mapQuery: "Balaji Mandir, Datala Road, Chandrapur, Maharashtra",
  },
  ranikhet: {
    name: "Rani Khet",
    hindi: "रानी खेत",
    address: "Datala Road, opposite Big Bull Turf, Chandrapur, Maharashtra 442401",
    mapQuery: "Ranikhet Meadows, Datala Road, Chandrapur, Maharashtra 442401",
  },
} satisfies Record<string, Place>;

export const venue = {
  name: places.lawn.name,
  address: "Datala Road",
  city: "Chandrapur, Maharashtra",
  mapQuery: places.lawn.mapQuery as string | null,
  phone: "[VENUE PHONE]",
  directions:
    "[DIRECTIONS FROM THE CITY CENTRE — e.g. main road, turn-off landmark, approximate drive time]",
  landmarks: ["Shri Balaji Mandir, Datala Road — where the baraat sets out from"],
};

/** The venue each side is shown: Imperial Lawn for the bride’s, Shri Balaji Mandir for the groom’s. */
export const venueFor = (side: "bride" | "groom") =>
  side === "bride"
    ? venue
    : {
        ...venue,
        name: places.mandir.name,
        mapQuery: places.mandir.mapQuery as string | null,
        landmarks: ["Imperial Lawn, Datala Road — where the baraat arrives for the wedding"],
      };

/** Whose patrika a function appears on. "both" = celebrated together. */
export type Side = "bride" | "groom" | "both";

export const sideLabel: Record<Side, string> = {
  bride: "Bride’s side",
  groom: "Groom’s side",
  both: "Everyone together",
};

/** Which door a guest came in by. Every page lives under /bride or /groom. */
export type GuestSide = "bride" | "groom";

export const guestSides: GuestSide[] = ["bride", "groom"];

export const doors: Record<GuestSide, { hindi: string; name: string; side: string; family: string; familyHindi: string }> = {
  bride: { hindi: "लड़की वाले", name: "Ladki Waale", side: "Bride’s side", family: "Kankani Family", familyHindi: "कांकानी परिवार" },
  groom: { hindi: "लड़के वाले", name: "Ladke Waale", side: "Groom’s side", family: "Bajaj Family", familyHindi: "बजाज परिवार" },
};

/** Each family’s printed invitation, as a Google Drive file id. The groom’s has not been shared yet. */
const patrikaFile: Partial<Record<GuestSide, string>> = { bride: "1YiwnJfH5BKMkM4W8QhETrztfhexYTcnk" };

export const patrikaFor = (side: GuestSide) => {
  const id = patrikaFile[side];
  return id ? { view: `https://drive.google.com/file/d/${id}/view`, download: `https://drive.google.com/uc?export=download&id=${id}` } : null;
};

/** Only the bride’s side is asked to RSVP. */
export const hasRsvp = (side: GuestSide) => side === "bride";

export type WeddingEvent = {
  slug: string;
  name: string;
  hindi: string;
  side: Side;
  day: 1 | 2;
  time: string;
  /** shown under the time, e.g. for ceremonies after midnight */
  timeNote?: string;
  place: Place;
  /** overrides place.name when a function moves between two places */
  location?: string;
  dressCode?: string;
  description: string;
  /** ISO 8601 date-times, used for "Add to calendar". */
  isoStart: string | null;
  isoEnd: string | null;
};

/* The verses are the ones printed on each family’s own patrika. */
export const daysBySide = {
  bride: [
    {
      day: 1,
      label: "Day 01",
      date: "Sunday, 24 January 2027",
      theme: "Shagun & Sangeet",
      verse: ["हल्दी-मेहंदी के रंग खिले, आँगन में शहनाई बाजे।", "गणपति का आशीष मिले, हर रस्म मंगल से साजे॥"],
    },
    {
      day: 2,
      label: "Day 02",
      date: "Monday, 25 January 2027",
      theme: "The Wedding",
      verse: ["सात वचन, सात फेरे, दो मन एक डोर में बँधते हैं।", "आप पधारें, आशीष दें, यही स्नेह से कहते हैं॥"],
    },
  ],
  groom: [
    {
      day: 1,
      label: "Day 01",
      date: "Sunday, 24 January 2027",
      theme: "Tilak, Mayra & Sangeet",
      verse: ["बांध लगन का धागा, उबटन हल्दी और चन्दन का।", "लगन चढ़ाकर होगा पूरण, कार्य मातृ पूजन का॥"],
    },
    {
      day: 2,
      label: "Day 02",
      date: "Monday, 25 January 2027",
      theme: "The Wedding",
      verse: ["भगवान सदा छाया रखना, दो दीप आज से जलते हैं।", "काँटों को पुष्प बना देना, दो पथिक राह पर चलते हैं।"],
    },
  ],
} satisfies Record<GuestSide, { day: 1 | 2; label: string; date: string; theme: string; verse: string[] }[]>;

const { lawn, mandir, ranikhet } = places;

export const events: WeddingEvent[] = [
  {
    slug: "vinayak-groom",
    name: "Tilak, Ghritpaan & Vinayak Sthapana",
    hindi: "तिलक, घृतपान, विनायक स्थापना",
    side: "groom",
    day: 1,
    time: "9:41 AM",
    place: mandir,
    description: "Rohit’s celebrations open with the tilak and the installation of Lord Ganesha.",
    isoStart: "2027-01-24T09:41:00+05:30",
    isoEnd: null,
  },
  {
    slug: "ghritpaan",
    name: "Ghritpaan & Ghee-Pilai",
    hindi: "घृतपान, घी-पिलाई",
    side: "bride",
    day: 1,
    time: "10:00 AM",
    place: mandir,
    description: "The family offers ghee to the bride with their blessings.",
    isoStart: "2027-01-24T10:00:00+05:30",
    isoEnd: null,
  },
  {
    slug: "pithi",
    name: "Chaak Pujan & Pithi",
    hindi: "चाक पूजन, पीठी",
    side: "bride",
    day: 1,
    time: "10:30 AM",
    place: lawn,
    dressCode: "Yellow & soft pastels",
    description: "The worship of the potter’s wheel, followed by the pithi (haldi), when the bride is anointed with turmeric.",
    isoStart: "2027-01-24T10:30:00+05:30",
    isoEnd: null,
  },
  {
    slug: "vinayak",
    name: "Vinayak Sthapana",
    hindi: "विनायक स्थापना",
    side: "bride",
    day: 1,
    time: "11:00 AM",
    place: lawn,
    description: "Lord Ganesha is installed and invoked, so that every ceremony ahead is free of obstacles.",
    isoStart: "2027-01-24T11:00:00+05:30",
    isoEnd: null,
  },
  {
    slug: "mayra-groom",
    name: "Mayra",
    hindi: "मायरा",
    side: "groom",
    day: 1,
    time: "2:00 PM",
    place: mandir,
    description: "The maternal family arrives with gifts and blessings for Rohit’s family.",
    isoStart: "2027-01-24T14:00:00+05:30",
    isoEnd: null,
  },
  {
    slug: "mayra",
    name: "Battisi & Mayra",
    hindi: "बत्तीसी, मायरा",
    side: "bride",
    day: 1,
    time: "2:30 PM",
    place: mandir,
    description: "The maternal family is welcomed as they bring gifts and blessings for Harshita’s family.",
    isoStart: "2027-01-24T14:30:00+05:30",
    isoEnd: null,
  },
  {
    slug: "sangeet",
    name: "Sangeet Sandhya",
    hindi: "संगीत संध्या",
    side: "both",
    day: 1,
    time: "7:00 PM",
    place: ranikhet,
    dressCode: "Royal evening — festive formal, jewel tones",
    description: "An evening of music and dance on the eve of the wedding.",
    isoStart: "2027-01-24T19:00:00+05:30",
    isoEnd: null,
  },
  {
    slug: "carnival",
    name: "Carnival",
    hindi: "कार्निवल",
    side: "both",
    day: 2,
    time: "9:00 AM",
    place: ranikhet,
    description: "The wedding day begins with a morning of fun.",
    isoStart: "2027-01-25T09:00:00+05:30",
    isoEnd: null,
  },
  {
    slug: "nikasi",
    name: "Nikasi",
    hindi: "निकासी",
    side: "groom",
    day: 2,
    time: "3:30 PM",
    place: mandir,
    location: "Shri Balaji Mandir to Imperial Lawn",
    dressCode: "Traditional Indian — formal",
    description: "The groom sets out, and the baraat makes its way from Shri Balaji Mandir to Imperial Lawn.",
    isoStart: "2027-01-25T15:30:00+05:30",
    isoEnd: null,
  },
  {
    slug: "baraat",
    name: "Baraat Swagat",
    hindi: "बारात स्वागत",
    side: "both",
    day: 2,
    time: "5:00 PM",
    place: lawn,
    dressCode: "Traditional Indian — formal",
    description: "The Kankani family welcomes the baraat at Imperial Lawn for the toran.",
    isoStart: "2027-01-25T17:00:00+05:30",
    isoEnd: null,
  },
  {
    slug: "varmala",
    name: "Varmala",
    hindi: "वरमाला",
    side: "both",
    day: 2,
    time: "5:30 PM",
    place: lawn,
    dressCode: "Traditional Indian — formal",
    description: "Harshita and Rohit exchange garlands.",
    isoStart: "2027-01-25T17:30:00+05:30",
    isoEnd: null,
  },
  {
    slug: "reception",
    name: "Reception & Dinner",
    hindi: "स्वागत समारोह एवं स्वरुचि भोज",
    side: "both",
    day: 2,
    time: "7:00 – 10:30 PM",
    place: lawn,
    dressCode: "Traditional Indian — formal",
    description: "Join both families for dinner and to bless the couple.",
    isoStart: "2027-01-25T19:00:00+05:30",
    isoEnd: "2027-01-25T22:30:00+05:30",
  },
  {
    slug: "panigrahan",
    name: "Panigrahan Sanskar",
    hindi: "पाणिग्रहण संस्कार",
    side: "both",
    day: 2,
    time: "1:00 AM",
    timeNote: "After midnight — early Tuesday, 26 January",
    place: lawn,
    dressCode: "Traditional Indian — formal",
    description: "The wedding ceremony: seven vows and seven pheras around the sacred fire.",
    isoStart: "2027-01-26T01:00:00+05:30",
    isoEnd: null,
  },
  {
    slug: "vidaai",
    name: "Peravani & Vidaai",
    hindi: "पेरावणी, विदाई",
    side: "both",
    day: 2,
    time: "5:00 AM",
    timeNote: "Early morning of Tuesday, 26 January",
    place: lawn,
    description: "Parting gifts and blessings, and a loving farewell to the bride.",
    isoStart: "2027-01-26T05:00:00+05:30",
    isoEnd: null,
  },
];

/** A guest sees their own side’s functions plus the shared ones. */
export const eventsFor = (side: GuestSide) => events.filter((e) => e.side === side || e.side === "both");

/** The celebrations guests can tick on the RSVP form. */
export const rsvpFunctions = [
  { slug: "shagun", name: "Shagun ceremonies · 24 Jan, daytime" },
  { slug: "sangeet", name: "Sangeet Sandhya · 24 Jan, 7 PM" },
  { slug: "carnival", name: "Carnival · 25 Jan, 9 AM" },
  { slug: "baraat-varmala", name: "Baraat & Varmala · 25 Jan, evening" },
  { slug: "reception", name: "Reception & Dinner · 25 Jan, 7 PM" },
  { slug: "panigrahan", name: "Panigrahan Sanskar · night of 25 Jan, 1 AM" },
];

/** One photo per function, shown on both the schedule and the timeline. */
export const eventImages: Record<string, ImageKey> = {
  "vinayak-groom": "event-vinayak",
  ghritpaan: "event-ghritpaan",
  pithi: "event-pithi",
  vinayak: "event-vinayak",
  "mayra-groom": "event-mayra-groom",
  mayra: "event-mayra",
  sangeet: "event-sangeet",
  carnival: "event-carnival",
  nikasi: "event-nikasi",
  baraat: "event-baraat",
  varmala: "event-varmala",
  reception: "event-reception",
  panigrahan: "event-panigrahan",
  vidaai: "event-vidaai",
};

export type Milestone = {
  key: string;
  title: string;
  hindi?: string;
  date: string;
  time?: string;
  venue?: string;
  mapQuery?: string;
  dressCode?: string;
  description: string;
  image: ImageKey;
  eventSlug?: string;
};

/** Build a timeline room from an event, with optional overrides. */
const room = (slug: string, extra: Partial<Milestone> = {}): Milestone => {
  const e = events.find((x) => x.slug === slug)!;
  return {
    key: e.slug,
    title: e.name,
    hindi: e.hindi,
    date: daysBySide.bride.find((d) => d.day === e.day)!.date,
    time: e.time,
    venue: e.location ?? `${e.place.name}, ${e.place.address}`,
    mapQuery: e.place.mapQuery,
    dressCode: e.dressCode,
    description: e.description,
    image: eventImages[e.slug],
    eventSlug: e.slug,
    ...extra,
  };
};

const opening: Milestone[] = [
  {
    key: "beginning",
    title: "The Beginning",
    hindi: "आरंभ",
    date: "[DATE THEY MET]",
    venue: "[PLACE THEY MET]",
    description:
      "Every palace begins with a single stone. This is where their story began — the first meeting, the first conversation.",
    image: "jharokha-mehrangarh",
  },
  {
    key: "engagement",
    title: "Engagement",
    hindi: "सगाई",
    date: "[ENGAGEMENT DATE]",
    venue: "[ENGAGEMENT VENUE]",
    description:
      "Rings exchanged before both families — a promise made in the presence of those who love them most.",
    image: "silver-art",
  },
];

const finale: Milestone[] = [
  room("reception"),
  room("panigrahan", { time: "1:00 AM — after midnight, early Tuesday 26 January" }),
  room("vidaai", {
    key: "forever",
    title: "The Beginning of Forever",
    hindi: "विदाई",
    date: "Tuesday, 26 January 2027",
    description: "With peravani and vidaai, two families become one, and a new chapter begins.",
  }),
];

export const milestonesBySide: Record<GuestSide, Milestone[]> = {
  bride: [
    ...opening,
    room("pithi"),
    room("vinayak"),
    room("mayra"),
    room("sangeet"),
    room("carnival"),
    room("baraat", {
      title: "Baraat & Varmala",
      hindi: "बारात एवं वरमाला",
      time: "Baraat 5:00 PM · Varmala 5:30 PM",
      description: "The baraat is welcomed at Imperial Lawn, and Harshita and Rohit exchange garlands.",
    }),
    ...finale,
  ],
  groom: [
    ...opening,
    room("vinayak-groom", { title: "Tilak & Vinayak Sthapana", hindi: "तिलक, विनायक स्थापना" }),
    room("mayra-groom"),
    room("sangeet"),
    room("carnival"),
    room("nikasi"),
    room("baraat", {
      title: "Baraat & Varmala",
      hindi: "बारात एवं वरमाला",
      time: "Baraat 5:00 PM · Varmala 5:30 PM",
      description: "The baraat is welcomed at Imperial Lawn, and Harshita and Rohit exchange garlands.",
    }),
    ...finale,
  ],
};

export const storyChapters: {
  title: string;
  hindi: string;
  body: string;
  placeholder: string;
  image: ImageKey;
}[] = [
  {
    title: "Two Paths",
    hindi: "दो राहें",
    body: "Long before they knew each other’s names, two lives were unfolding in two homes — each shaped by family, by faith and by the colours of Rajasthan.",
    placeholder: "[A few lines about Harshita’s and Rohit’s growing-up years]",
    image: "thar-dunes",
  },
  {
    title: "One Meeting",
    hindi: "एक मुलाक़ात",
    body: "Then, one day, the paths crossed. A meeting that seemed ordinary at the time — and that neither of them would ever forget.",
    placeholder: "[How and where Harshita and Rohit first met]",
    image: "jaisalmer-balcony",
  },
  {
    title: "Two Families",
    hindi: "दो परिवार",
    body: "The Kankanis and the Bajajs came together over chai and conversation, and discovered they had far more in common than two children who had found each other.",
    placeholder: "[A memory from when the families first met]",
    image: "patrika-gate",
  },
  {
    title: "One Promise",
    hindi: "एक वचन",
    body: "With the blessings of their elders, a promise was made — to walk every path ahead together.",
    placeholder: "[The proposal or roka story]",
    image: "diya-lamp",
  },
  {
    title: "Forever",
    hindi: "सदा",
    body: "And now the palace gates are open. Everything that comes next, they begin with you beside them.",
    placeholder: "[A closing note from the couple]",
    image: "lake-palace",
  },
];

export type FamilyMember = { name: string; relation: string; initial: string; photo?: ImageKey };

/** Names as printed on the patrika, kept in Devanagari. */
export type HostGroup = { title: string; meaning: string; lines: string[] };

export const families: {
  key: "kankani" | "bajaj";
  name: string;
  side: string;
  hindi: string;
  home: string;
  members: FamilyMember[];
  hosts: HostGroup[];
  note?: { title: string; text: string; from: string };
}[] = [
  {
    key: "kankani",
    name: "Kankani Family",
    side: "The Bride’s Family",
    hindi: "कांकानी परिवार",
    home: "Mumbai, Maharashtra",
    members: [
      { name: "Late Shri Sampatlalji Kankani", relation: "Grandfather of the Bride", initial: "S" },
      { name: "Smt. Mohinidevi Kankani", relation: "Grandmother of the Bride", initial: "M" },
      { name: "Shri Giriraj Kankani", relation: "Father of the Bride", initial: "G" },
      { name: "Smt. Kavita Kankani", relation: "Mother of the Bride", initial: "K" },
      { name: "Harshita Kankani", relation: "The Bride", initial: "H" },
    ],
    hosts: [
      { title: "विनीत", meaning: "With humble regards", lines: ["गिरिराज, शिवदयाल कांकानी"] },
      {
        title: "दर्शनाभिलाषी",
        meaning: "Longing to see you",
        lines: ["जुगलकिशोर, बृजगोपाल, नारायणलाल कांकानी"],
      },
      { title: "स्वागतोत्सुक", meaning: "Eager to welcome you", lines: ["दिवेश, निहाल, सिया, साकेत", "एवं समस्त कांकानी परिवार"] },
      {
        title: "विशेष प्रार्थी",
        meaning: "With a special request",
        lines: ["श्री जुगलकिशोरजी पेरीवाल (जयपुर)", "श्री किशनजी बंग (किशनगढ़)"],
      },
      {
        title: "ननिहाल पक्ष",
        meaning: "The maternal family",
        lines: ["श्री चम्पालालजी भराड़िया", "श्री राजगोपालजी भराड़िया, श्री गोविंदगोपालजी भराड़िया", "(इचलकरंजी)"],
      },
    ],
  },
  {
    key: "bajaj",
    name: "Bajaj Family",
    side: "The Groom’s Family",
    hindi: "बजाज परिवार",
    home: "Chandrapur, Maharashtra",
    members: [
      { name: "Late Shri Sobhagmalji Bajaj", relation: "Grandfather of the Groom", initial: "S" },
      { name: "Late Smt. Munnadevi Bajaj", relation: "Grandmother of the Groom", initial: "M" },
      { name: "Shri Manishkumarji Bajaj", relation: "Father of the Groom", initial: "M" },
      { name: "Smt. Seemadevi Bajaj", relation: "Mother of the Groom", initial: "S" },
      { name: "Rohit Bajaj", relation: "The Groom", initial: "R" },
    ],
    hosts: [
      { title: "विनीत", meaning: "With humble regards", lines: ["सौ. सीमा – श्री मनीष बजाज"] },
      {
        title: "दर्शनाभिलाषी",
        meaning: "Longing to see you",
        lines: [
          "सुभाष, विनोद, श्यामलाल, मन्नालाल, ओमप्रकाश,",
          "चंद्रकांत, राधेश्याम, दिनेश, हनुमान, सुधीर (एच), महेश,",
          "श्रीकांत, रवि कुमार एवं समस्त बजाज परिवार",
        ],
      },
      {
        title: "स्वागतोत्सुक",
        meaning: "Eager to welcome you",
        lines: ["श्री राजगोपालजी दरक, श्री नंदकिशोरजी दरक,", "श्री नवनीतजी दरक, श्री पुरुषोत्तमजी दरक,", "श्री शंकरलालजी दरक (हैद्राबाद)"],
      },
      {
        title: "विशेष प्रार्थी",
        meaning: "With a special request",
        lines: ["सौ. कविता – महेश कुमार बजाज (हैद्राबाद)", "संस्कार परिवार चंद्रपुर"],
      },
      {
        title: "ननिहाल पक्ष",
        meaning: "The maternal family",
        lines: ["श्री मनोजकुमार सारडा,", "सौ. स्नेहा – श्री जितेंद्रकुमार सारडा,", "श्री धरमनंदन काबरा, श्री विजयनंदन काबरा"],
      },
    ],
    note: { title: "मीठी मनुहार", text: "मेरे मामा की शादी में जरूर जरूर आना…", from: "रिशीव, खुश, विया" },
  },
];

export type Contact = {
  /** whose family this contact belongs to; omit for shared contacts */
  side?: GuestSide;
  role: string;
  name: string;
  phone: string;
  whatsapp: string;
  email?: string;
  note?: string;
};

export const contacts: Contact[] = [
  { side: "bride", role: "Bride’s Family", name: "Shivdayal Kankani", phone: "+91 96124 96101", whatsapp: "+91 96124 96101" },
  { side: "bride", role: "Bride’s Family", name: "Divesh Kankani", phone: "+91 89287 51144", whatsapp: "+91 89287 51144" },
  { side: "groom", role: "Groom’s Family", name: "Manish Bajaj", phone: "+91 94221 39497", whatsapp: "+91 94221 39497" },
];

/** The guest’s own side first, then the other family, then shared contacts. */
export const contactsFor = (side: GuestSide) => {
  const rank = (c: Contact) => (!c.side ? 2 : c.side === side ? 0 : 1);
  return [...contacts].sort((a, b) => rank(a) - rank(b));
};

export const travel = {
  air: {
    airport: "Nagpur (Dr. Babasaheb Ambedkar International)",
    distance: "About 2½–3 hours by road",
    notes:
      "[Which cities have direct flights, and whether airport pickups are being arranged for guests]",
  },
  train: {
    station: "Chandrapur (CD)",
    distance: "[DISTANCE / DRIVE TIME TO VENUE]",
    notes: "[Useful trains from major cities, and whether station pickups are arranged]",
  },
  road: {
    notes: "[Driving route from nearby cities — highways, approximate time, toll notes]",
    from: [
      { city: "Nagpur", time: "About 2½–3 hours" },
      { city: "[NEARBY CITY 2]", time: "[DRIVE TIME]" },
      { city: "[NEARBY CITY 3]", time: "[DRIVE TIME]" },
    ],
  },
  local: {
    notes:
      "[Shuttle timings to the venue, taxi apps that work locally, and who to call for pickups]",
  },
};

/* places guests can visit between or after the functions */
export const sights: { name: string; note: string }[] = [
  { name: "Mahakali Temple", note: "The city’s best-known temple, dedicated to Goddess Mahakali." },
  { name: "Anchaleshwar Temple", note: "An old Shiva temple just outside the gates of the Gond fort." },
  { name: "Chandrapur Fort", note: "The fort of the Gond kings, with its old gateways." },
  { name: "Ramala Lake", note: "A quiet lake in the heart of the city, good for an evening walk." },
  { name: "Junona Lake", note: "About 15 km from town, with boating." },
  { name: "Tadoba Tiger Reserve", note: "Tiger safaris. Book well ahead. The core zone is usually closed on Tuesdays." },
];

export const dressCodes: {
  /** set when only one side has this function */
  side?: GuestSide;
  event: string;
  hindi: string;
  mood: string;
  palette: { name: string; hex: string }[];
  women: string;
  men: string;
  image: ImageKey;
}[] = [
  {
    side: "bride",
    event: "Pithi (Haldi)",
    hindi: "पीठी",
    mood: "Yellow & pastel",
    palette: [
      { name: "Turmeric", hex: "#d9a92b" },
      { name: "Butter", hex: "#f1dc93" },
      { name: "Mint", hex: "#b8d4b0" },
      { name: "Ivory", hex: "#f5ebdd" },
    ],
    women: "Yellow or pastel cotton suits and saris — something you don’t mind staining.",
    men: "Yellow or white cotton kurtas. Leave the silks for the evening.",
    image: "haldi",
  },
  {
    event: "Sangeet",
    hindi: "संगीत",
    mood: "Royal evening · festive formal",
    palette: [
      { name: "Emerald", hex: "#1f5a4a" },
      { name: "Sapphire", hex: "#24346b" },
      { name: "Wine", hex: "#6b1f33" },
      { name: "Antique gold", hex: "#b08a45" },
    ],
    women: "Jewel-toned lehengas, gowns or saris — mirror-work and sequins welcome.",
    men: "Bandhgalas, Jodhpuri suits or embroidered sherwanis.",
    image: "kalbelia",
  },
  {
    event: "Wedding",
    hindi: "विवाह",
    mood: "Traditional Indian · formal",
    palette: [
      { name: "Sindoor red", hex: "#a42a25" },
      { name: "Maroon", hex: "#5a1e25" },
      { name: "Saffron", hex: "#d9822b" },
      { name: "Ivory & gold", hex: "#efe0c9" },
    ],
    women: "Traditional saris, poshak or lehengas; heirloom jewellery.",
    men: "Sherwani or achkan with a safa — turbans will be tied for the baraat.",
    image: "turban",
  },
];

export const dressCodesFor = (side: GuestSide) => dressCodes.filter((d) => !d.side || d.side === side);

export type Faq = { q: string; a: string; link?: { href: string; label: string } };

/** Links are written without the side; the page adds /bride or /groom. */
export const faqsFor = (side: GuestSide): Faq[] => {
  const bride = side === "bride";
  const all: Faq[] = [
    {
      q: "What should I wear?",
      a: bride
        ? "Yellow and pastels for the pithi (haldi), jewel tones for the Sangeet, and traditional formal wear for the wedding."
        : "Jewel tones and festive formal wear for the Sangeet, and traditional Indian formal wear for the baraat, varmala, reception and pheras.",
    },
    {
      q: "Where are the functions?",
      a: bride
        ? "On 24 January the Ghritpaan and Mayra are at Shri Balaji Mandir, the Pithi and Vinayak Sthapana at Imperial Lawn, and the Sangeet at Rani Khet. On 25 January the Carnival is at Rani Khet and the wedding at Imperial Lawn. All are on Datala Road, Chandrapur, Maharashtra."
        : "On 24 January the tilak and mayra are at Shri Balaji Mandir, Datala Road, Chandrapur, and the Sangeet is at Rani Khet, also on Datala Road. On 25 January the Carnival is at Rani Khet and the wedding at Imperial Lawn; the nikasi sets out from the mandir.",
      link: { href: "/venue", label: "Venue & map" },
    },
    {
      q: "What time should I arrive?",
      a: `Please arrive 15–20 minutes before the start time listed for each function. On 25 January ${
        bride ? "the baraat is welcomed at Imperial Lawn at 5:00 PM" : "the nikasi is at 3:30 PM, the baraat reaches Imperial Lawn at 5:00 PM"
      } and the varmala is at 5:30 PM. The pheras are at 1:00 AM that night, so the date will already be 26 January.`,
      link: { href: "/schedule", label: "Full schedule" },
    },
    {
      q: "How do I reach the venue?",
      a: "The nearest airport is Nagpur, about 2½–3 hours by road, and the local railway station is Chandrapur.",
      link: { href: "/travel", label: "Travel guide" },
    },
    {
      q: "Are children welcome?",
      a: "[CHILDREN POLICY — e.g. Yes, little ones are very welcome at all functions].",
    },
    {
      q: "What are the wedding functions?",
      a: bride
        ? "On Sunday 24 January: Ghritpaan, Pithi, Vinayak Sthapana, Mayra and the Sangeet Sandhya. On Monday 25 January: the Carnival, Baraat Swagat, Varmala, Reception and, after midnight, the Panigrahan Sanskar and Vidaai."
        : "On Sunday 24 January: Tilak, Ghritpaan, Vinayak Sthapana, Mayra and the Sangeet Sandhya. On Monday 25 January: the Carnival, Nikasi, Baraat, Varmala, Reception and, after midnight, the Panigrahan Sanskar and Vidaai.",
      link: { href: "/schedule", label: "Day-by-day schedule" },
    },
    {
      q: "Who can I contact for help?",
      a: `Please call ${bride ? "Shivdayal Kankani or Divesh Kankani" : "Manish Bajaj"}. ${bride ? "Their numbers are" : "The number is"} on the contact page.`,
      link: { href: "/contact", label: "Contact details" },
    },
  ];
  /* unanswered questions stay hidden until their [PLACEHOLDER] is filled in */
  return all.filter((f) => !isPlaceholder(f.a));
};
