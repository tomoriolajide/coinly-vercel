import type { MetadataRoute } from "next";

const BASE = "https://coinly-vercel.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/faqs", "/get-started", "/contact", "/terms", "/privacy"].map((path) => ({
    url: `${BASE}${path}`,
  }));
}
