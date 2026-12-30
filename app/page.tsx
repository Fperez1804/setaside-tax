import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { HeroEstimate } from "@/components/HeroEstimate";
import { GUIDES } from "@/data/guides";
import { STATES } from "@/data/us-states";
import { CALCULATORS, TAX_YEAR, UPDATED } from "@/lib/site-config";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const tile = "card block transition-colors hover:border-cyan/60";

export default function Home() {
  return (
    <>
      <section className="grid items-center gap-8 py-6 lg:grid-cols-2">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">Know what to save before the IRS asks.</h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-soft">Free {TAX_YEAR} tax calculators for US freelancers, gig drivers and side hustlers. No signup, and your numbers never leave your browser.</p>
          <p className="mt-3 text-sm text-soft">Federal figures from IRS and SSA {TAX_YEAR} announcements. Reviewed {UPDATED}.</p>
        </div>
        <HeroEstimate />
      </section>

      <h2 className="mt-10 mb-4 text-2xl font-bold">Calculators</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {CALCULATORS.map((c) => (
          <Link key={c.href} href={c.href} className={tile}>
            <h3 className="text-lg font-bold text-ink">{c.name}</h3>
            <p className="mt-1 text-soft">{c.blurb}</p>
          </Link>
        ))}
      </div>

      <AdSlot id="home-mid" />

      <h2 id="states" className="mb-4 text-2xl font-bold">1099 tax calculator by state</h2>
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-5">
        {STATES.map((s) => (
          <li key={s.slug}>
            <Link href={`/calculators/1099-tax-calculator/${s.slug}`} className="flex min-h-11 items-center justify-between gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-sm hover:border-cyan/60">
              {s.name}<span className="money text-soft">{s.abbr}</span>
            </Link>
          </li>
        ))}
      </ul>

      <h2 className="mt-10 mb-4 text-2xl font-bold">Guides</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {GUIDES.map((g) => (
          <Link key={g.slug} href={`/guides/${g.slug}`} className={tile}>
            <h3 className="font-bold text-ink">{g.title}</h3>
            <p className="mt-1 text-sm text-soft">{g.description}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
