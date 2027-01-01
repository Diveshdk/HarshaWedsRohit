// Link-preview photos (WhatsApp etc.), a different one for each page.
// Run: node scripts/photos/previews.mjs   Output: public/images/previews/<page>.jpg, 1200x630
// Photos are only turned upright, cropped and resized. Used by src/lib/meta.ts.
import sharp from "sharp";
import { mkdirSync } from "node:fs";

// page, original in /photos-original, where the wide crop starts (fraction of the photo's height)
const PREVIEWS = [
  ["entrance", "shoots/16.jpg", 0.26],
  ["home", "shoots/3.jpg", 0.28],
  ["story", "shoots/7.jpg", 0.26],
  ["timeline", "golden-field.jpg", 0.47],
  ["schedule", "shoots/18.jpg", 0.13],
  ["gallery", "shoots/17.jpg", 0.31],
  ["royal-court", "meadow.jpg", 0.32],
  ["venue", "shoots/12.jpg", 0.09],
  ["travel", "shoots/16.jpg", 0.25],
  ["dress-code", "shoots/14.jpg", 0.17],
  ["rsvp", "shoots/10.jpg", 0.01],
  ["faq", "shoots/13.jpg", 0.15],
  ["contact", "shoots/9.jpg", 0.11],
  ["credits", "city-lights.jpg", 0.29],
];

mkdirSync("public/images/previews", { recursive: true });
await Promise.all(
  PREVIEWS.map(async ([page, file, top]) => {
    const { data, info } = await sharp(`photos-original/${file}`).rotate().toBuffer({ resolveWithObject: true });
    const height = Math.round((info.width * 630) / 1200);
    await sharp(data)
      .extract({ left: 0, top: Math.round(info.height * top), width: info.width, height })
      .resize(1200, 630)
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(`public/images/previews/${page}.jpg`);
  }),
);
