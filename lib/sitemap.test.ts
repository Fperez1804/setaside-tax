import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { GUIDES } from "../data/guides.ts";
import { STATES } from "../data/us-states.ts";
import { CALCULATORS, LEGAL, SITE_URL } from "./site-config.ts";

const paths = [
  "",
  ...CALCULATORS.map((c) => c.href),
  ...STATES.map((s) => `/calculators/1099-tax-calculator/${s.slug}`),
  "/guides",
  ...GUIDES.map((g) => `/guides/${g.slug}`),
  ...LEGAL.map((l) => l.href),
];

// public/sitemap.xml and robots.txt are hand-kept static files; this fails when they drift from the data.
test("static sitemap and robots match the site", () => {
  const xml = readFileSync("public/sitemap.xml", "utf8");
  assert.deepEqual([...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]), paths.map((p) => SITE_URL + p));
  assert.ok(readFileSync("public/robots.txt", "utf8").includes(`Sitemap: ${SITE_URL}/sitemap.xml`));
});
