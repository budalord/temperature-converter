import type { MetadataRoute } from "next";

const BASE_URL = "https://tempconvert.tools";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 1 },
    { url: `${BASE_URL}/celsius-to-fahrenheit`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.9 },
    { url: `${BASE_URL}/fahrenheit-to-celsius`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.9 },
    { url: `${BASE_URL}/celsius-to-kelvin`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.8 },
  ];

  return staticPages;
}