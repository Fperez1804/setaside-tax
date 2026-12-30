import { Breadcrumbs } from "@/components/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { GUIDES } from "@/data/guides";

export const metadata: Metadata = {
  title: "Freelance Tax Guides",
  description: "Plain-English guides to 1099 taxes, quarterly payments and deductions for US freelancers.",
  alternates: { canonical: "/guides" },
};

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl">
      <Breadcrumbs trail={[{ name: "Guides", path: "/guides" }]} />
      <h1 className="text-3xl font-extrabold text-ink">Freelance tax guides</h1>
      <p className="mt-2 text-lg text-soft">Short, practical reading for people who get paid on a 1099.</p>
      <ul className="mt-6 space-y-4">
        {GUIDES.map((g) => (
          <li key={g.slug}>
            <Link href={`/guides/${g.slug}`} className="card block hover:border-cyan/60">
              <h2 className="text-lg font-bold text-ink">{g.title}</h2>
              <p className="mt-1 text-soft">{g.description}</p>
            </Link>
          </li>
        ))}
      </ul>
      <AdSlot id="guides-bottom" />
    </div>
  );
}
