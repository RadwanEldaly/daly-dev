import type { MetadataRoute } from "next";
import { SITE_PAGES } from "@/content/navigation";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://dalydev.online";

  const routes = SITE_PAGES.filter((p) => p.inSitemap !== false).map((p) => ({
    path: p.path.replace(/^\//, ""),
    priority: p.sitemapPriority ?? 0.8,
    freq: p.sitemapFreq ?? ("monthly" as const),
  }));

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
