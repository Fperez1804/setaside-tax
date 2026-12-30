import Link from "next/link";
import { GUIDES } from "@/data/guides";
import { CALCULATORS, SITE_URL, TAX_YEAR, UPDATED } from "@/lib/site-config";
import { AdSlot } from "./AdSlot";
import { Breadcrumbs, JsonLd } from "./seo";

export function CalculatorPage({ title, intro, path, children, extra, trail }: {
  title: string; intro: string; path: string; trail?: { name: string; path: string }[]; children: React.ReactNode; extra?: React.ReactNode;
}) {
  return (
    <>
      <Breadcrumbs trail={trail ?? [{ name: title, path }]} />
      <JsonLd data={{ "@type": "WebApplication", name: title, description: intro, url: `${SITE_URL}${path}`, applicationCategory: "FinanceApplication", operatingSystem: "Any", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } }} />
      <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{title}</h1>
      <p className="mt-2 mb-6 max-w-2xl text-lg leading-relaxed text-soft">{intro}</p>
      {children}
      <AdSlot id="calculator-mid" />
      {extra}
      <section className="mt-8 max-w-3xl space-y-3 leading-relaxed">
        <h2 className="text-xl font-bold">What this estimate includes</h2>
        <p>Results use {TAX_YEAR} federal brackets and the standard deduction, last reviewed {UPDATED}. State tax uses one planning rate per state. Local taxes, credits, retirement contributions, the self-employed health insurance deduction and itemized deductions are not modeled. Read the <Link className="link" href="/disclaimer">tax disclaimer</Link> before acting on a number.</p>
        <h2 className="pt-4 text-xl font-bold">Next steps</h2>
        <ul className="list-disc space-y-1 pl-5">
          {CALCULATORS.filter((c) => c.href !== path).map((c) => <li key={c.href}><Link className="link" href={c.href}>{c.name}</Link></li>)}
          {GUIDES.slice(0, 3).map((g) => <li key={g.slug}><Link className="link" href={`/guides/${g.slug}`}>{g.title}</Link></li>)}
        </ul>
      </section>
      <AdSlot id="calculator-leaderboard" minHeight={100} />
    </>
  );
}
