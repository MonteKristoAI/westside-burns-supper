import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Native Next.js on Vercel — full next/image optimization.
  turbopack: {
    root: __dirname,
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // The HubSpot site these replace is gone, but its addresses are still in
  // printed programmes, old emails and search results. 308 so the link equity
  // and the bookmarks follow.
  async redirects() {
    return [
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/pricing-and-packages", destination: "/tickets", permanent: true },
      { source: "/sponsorship", destination: "/sponsors", permanent: true },
    ];
  },
};

export default nextConfig;
