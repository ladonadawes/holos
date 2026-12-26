import type { MetadataRoute } from "next";
import { SITE_URL } from "./_lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/discovery`, changeFrequency: "monthly", priority: 0.8 },
  ];
}
