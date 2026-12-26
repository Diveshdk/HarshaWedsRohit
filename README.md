# ROHAR — Harshita ♡ Rohit Wedding Website

A Rajasthani palace wedding invitation, built with Next.js 15, TypeScript, Tailwind CSS v4 and Framer Motion.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## How the site is organised

- `/` is the entrance: one short scroll up the desert road, then two doors, **Ladki Waale** (`/bride`) and **Ladke Waale** (`/groom`). The chosen door opens into the courtyard and the invitation.
- Everything inside lives under the chosen side, so a reload or a shared link opens the same room on the same side. You can send `/bride` or `/groom` directly to each family's guests.
- The schedule, timeline, FAQ, dress guide and contact order follow the side (`eventsFor`, `milestonesBySide`, `faqsFor`, `dressCodesFor`, `contactsFor` in `src/content/wedding.ts`). Families are the same on both sides.
- RSVP exists only on the bride's side (`hasRsvp`). `/groom/rsvp` is a 404.
- The name in the header, footer and browser tab is `siteTitle` in `src/content/wedding.ts`.
- The rooms under each side: `/story`, `/timeline`, `/schedule`, `/gallery`, `/royal-court`, `/venue`, `/travel`, `/dress-code`, `/rsvp`, `/faq`, `/contact`, plus `/credits` for photo credits.
- Page transitions live in `src/components/RoomTransition.tsx`:
  - doorway: timeline, venue, travel
  - jharokha: gallery
  - curtains: families, story, dress code
  - invitation card: schedule, RSVP, FAQ, contact

## Filling in the real details

**All wedding text is in `src/content/wedding.ts`.** Anything in `[SQUARE BRACKETS]` is a placeholder. The site shows placeholders with a dashed underline. Buttons for phone, WhatsApp, email, maps and calendar stay disabled until their values are filled in.

- **Dates and times:** fill in `isoStart` and `isoEnd` on each event to turn on "Add to calendar".
- **Map:** set `venue.mapQuery` (for example `"Venue Name, City"`). This turns on the live map embed and the directions links.
- **Events:** the functions, dates and times come from the two families' patrikas. Each event has a `side` (`bride`, `groom` or `both`). RSVP choices are in `rsvpFunctions`.
- **Invocation:** the line at the top of the invitation (`॥ श्री गणेशाय नमः ॥`) is set in `src/components/home/Invitation.tsx`.

## Replacing photographs

Every photo goes through `src/content/images.ts`. The current photos are openly licensed Wikimedia Commons images of Rajasthan (credits are in `image-credits.json` and at `/credits`). They do not show the couple.

To swap a photo:
1. Put the new photo in `public/images/wedding/`.
2. Update that key's `src`, `width`, `height` and `alt`.

When no placeholder photos remain, remove `/credits` and the footer note.

## RSVP

`POST /api/rsvp` validates each reply. If `RSVP_WEBHOOK_URL` is set (for example a Google Apps Script web app that appends to a Sheet, or a Zapier/Make hook), the reply is forwarded there as JSON. Without it, replies are only written to the server log. **Set the webhook before sharing the site.**

## Motion and performance

- The scenes are drawn as SVG in `scripts/scenes/` and rendered to WebP in `public/images/scenes/` by `scripts/render-scenes.mjs`. The site only moves those finished pictures. Re-run the script after editing a scene; don't put the live SVGs back on the page, because redrawing them while scrolling is what made the first version lag.
- Portrait phones load a smaller crop of each scene (`*-tall.webp`).
- With `prefers-reduced-motion`, `/` shows the two doors straight away with no scrolling or animation.
- Ambience is an optional tanpura-style drone made in the browser. It is off until the guest turns it on.
# HarshaWedsRohit
