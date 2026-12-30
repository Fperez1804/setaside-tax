import type { MetadataRoute } from "next";
import { GUIDES } from "@/data/guides";
import { STATES } from "@/data/us-states";
import { CALCULATORS, LEGAL, SITE_URL } from "@/lib/site-config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    ...CALCULATORS.map((c) => c.href),
    ...STATES.map((s) => `/calculators/1099-tax-calculator/${s.slug}`),
    "/guides",
    ...GUIDES.map((g) => `/guides/${g.slug}`),
    ...LEGAL.map((l) => l.href),
  ].map((path) => ({ url: `${SITE_URL}${path}` }));
}
