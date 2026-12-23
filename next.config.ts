import type { NextConfig } from "next";

// addresses from before the site had two sides
const oldRooms = "story|timeline|schedule|gallery|royal-court|venue|travel|dress-code|rsvp|faq|contact|credits";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: `/:room(${oldRooms})`, destination: "/", permanent: false }];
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
