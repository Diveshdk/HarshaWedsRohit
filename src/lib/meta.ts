import type { Metadata } from "next";
import { siteTitle } from "@/content/wedding";

/** Pages with their own link-preview photo in /public/images/previews (made by scripts/photos/previews.mjs). */
type Preview =
  | "entrance" | "home" | "story" | "timeline" | "schedule" | "gallery" | "royal-court"
  | "venue" | "travel" | "dress-code" | "rsvp" | "faq" | "contact" | "credits";

/** What WhatsApp and others show when a page's link is shared. */
export const preview = (page: Preview): Pick<Metadata, "openGraph" | "twitter"> => ({
  openGraph: {
    type: "website",
    siteName: siteTitle,
    locale: "en_IN",
    // "?v=2" makes WhatsApp fetch the changed entrance photo, not its saved copy
    images: [{ url: `/images/previews/${page}.jpg${page === "entrance" ? "?v=2" : ""}`, width: 1200, height: 630, type: "image/jpeg", alt: "Harshita and Rohit" }],
  },
  twitter: { card: "summary_large_image" },
});
