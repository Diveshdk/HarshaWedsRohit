import type { NextConfig } from "next";
import { rooms } from "./src/content/routes";

// rooms marked `locked` in src/content/routes.ts cannot be opened by typing the address either
const lockedRooms = rooms.filter((r) => r.locked).map((r) => r.href.slice(1)).join("|");

// addresses from before the site had two sides
const oldRooms = "story|timeline|schedule|gallery|royal-court|venue|travel|dress-code|rsvp|faq|contact|credits";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: `/:room(${oldRooms})`, destination: "/", permanent: false },
      { source: `/:side(bride|groom)/:room(${lockedRooms})`, destination: "/:side", permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
    ];
  },
};

export default nextConfig;
