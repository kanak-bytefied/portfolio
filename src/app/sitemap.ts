import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { CASES } from "@/data/cases";
import { absoluteUrl, LEGAL_LINKS, NAV_LINKS } from "@/data/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("max");

  const lastModified = new Date();
  const routes = [...new Set([...NAV_LINKS, ...LEGAL_LINKS].map((l) => l.href))];

  return [
    ...routes.map((route) => ({
      url: absoluteUrl(route),
      lastModified,
    })),
    ...CASES.map((c) => ({
      url: absoluteUrl(`/case-study/${c.slug}`),
      lastModified,
    })),
  ];
}
