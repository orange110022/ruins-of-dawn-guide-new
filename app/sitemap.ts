import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n";
import { pages } from "@/lib/content";
import { siteUrl, basePath } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  for (const locale of locales) {
    for (const page of pages) {
      entries.push({
        url: `${siteUrl}${basePath}/${locale}${page.path === "/" ? "" : page.path}/`,
        lastModified: new Date(page.updated),
        changeFrequency: page.path === "/" ? "daily" : "weekly",
        priority: page.path === "/" ? 1 : 0.8,
      });
    }
  }
  return entries;
}
