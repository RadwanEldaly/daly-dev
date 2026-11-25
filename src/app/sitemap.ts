import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://dalydev.online";

  const routes = [
    { path: "", priority: 1.0, freq: "weekly" as const },
    { path: "services", priority: 0.9, freq: "monthly" as const },
    { path: "portfolio", priority: 0.9, freq: "weekly" as const },
    { path: "pricing", priority: 0.85, freq: "monthly" as const },
    { path: "systems", priority: 0.85, freq: "monthly" as const },
    { path: "about", priority: 0.8, freq: "monthly" as const },
    { path: "contact", priority: 0.85, freq: "monthly" as const },
    { path: "privacy", priority: 0.4, freq: "yearly" as const },
  ];

  const sitemapEntries: MetadataRoute.Sitemap = [];

  for (const route of routes) {
    const arPath = route.path ? `/${route.path}` : "/";
    const enPath = route.path ? `/en/${route.path}` : "/en";

    // Arabic Entry (default)
    sitemapEntries.push({
      url: `${baseUrl}${arPath}`,
      lastModified: new Date(),
      changeFrequency: route.freq,
      priority: route.priority,
      alternates: {
        languages: {
          ar: `${baseUrl}${arPath}`,
          en: `${baseUrl}${enPath}`,
          "x-default": `${baseUrl}${arPath}`,
        },
      },
    });

    // English Entry
    sitemapEntries.push({
      url: `${baseUrl}${enPath}`,
      lastModified: new Date(),
      changeFrequency: route.freq,
      priority: Math.max(0.1, Number((route.priority - 0.05).toFixed(2))),
      alternates: {
        languages: {
          ar: `${baseUrl}${arPath}`,
          en: `${baseUrl}${enPath}`,
          "x-default": `${baseUrl}${arPath}`,
        },
      },
    });
  }

  return sitemapEntries;
}
