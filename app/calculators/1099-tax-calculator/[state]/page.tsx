import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalculatorPage } from "@/components/CalculatorPage";
import { TaxCalculator } from "@/components/TaxCalculator";
import { FaqSection } from "@/components/seo";
import { LOCAL_TAXES, NEIGHBORS, STATES, type State } from "@/data/us-states";
import { calc1099, usd } from "@/lib/tax";

export const dynamicParams = false;
export const generateStaticParams = () => STATES.map((s) => ({ state: s.slug }));

const find = (slug: string) => STATES.find((s) => s.slug === slug) ?? notFound();
const pct = (s: State) => `${+(s.taxRate * 100).toFixed(2)}%`;

export async function generateMetadata({ params }: PageProps<"/calculators/1099-tax-calculator/[state]">): Promise<Metadata> {
  const s = find((await params).state);
  return {
    title: `${s.name} 1099 Tax Calculator 2027`,
    description: `Estimate 2027 taxes on ${s.name} freelance income: 15.3% self-employment tax, federal tax and ${s.taxRate ? `about ${pct(s)} state tax` : "no state income tax"}.`,
    alternates: { canonical: `/calculators/1099-tax-calculator/${s.slug}` },
  };
}

export default async function Page({ params }: PageProps<"/calculators/1099-tax-calculator/[state]">) {
  const s = find((await params).state);
  const ex = calc1099(60_000, 5_000, s.taxRate, "single");
  const faq = [
    { q: `Does ${s.name} tax 1099 income?`, a: s.taxRate ? `Yes. ${s.note} This calculator uses a ${pct(s)} planning rate.` : `${s.note} You still owe federal income tax and self-employment tax.` },
    { q: `How much should a ${s.name} freelancer set aside for taxes?`, a: `A single filer with $60,000 of 1099 income and $5,000 of expenses would set aside about ${ex.setAside}% of each payment, or ${usd(ex.total)} for 2027, under this estimate.` },
    { q: `When are quarterly estimated taxes due in ${s.name}?`, a: `Federal payments for 2027 are due April 15, June 15 and September 15, 2027, and January 18, 2028. ${s.taxRate ? `${s.name} sets its own state schedule and rules, so confirm them with the state revenue department.` : "There is no state estimated income tax payment on earned income."}` },
  ];
  const rows = [50_000, 75_000, 100_000, 150_000].map((gross) => calc1099(gross, 0, s.taxRate, "single"));
  const neighbors = NEIGHBORS[s.abbr].map((abbr) => STATES.find((o) => o.abbr === abbr)!);
  return (
    <CalculatorPage
      path={`/calculators/1099-tax-calculator/${s.slug}`}
      title={`${s.name} 1099 Tax Calculator 2027`}
      intro={s.taxRate ? `${s.name} (${s.abbr}) freelancers pay self-employment tax, federal income tax and state income tax. Adjust your numbers below.` : `${s.name} (${s.abbr}) has no state income tax on your freelance earnings. Federal taxes still apply.`}
      trail={[{ name: "1099 Tax Calculator", path: "/calculators/1099-tax-calculator" }, { name: s.name, path: `/calculators/1099-tax-calculator/${s.slug}` }]}
      extra={
        <div className="max-w-3xl leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl font-bold">2027 {s.name} tax on 1099 income</h2>
            <div className="card overflow-x-auto !p-0">
              <table className="w-full text-right text-sm">
                <caption className="p-3 text-left">Single filer, no business expenses. State tax is an estimate using the {pct(s)} planning rate, without state deductions or zero brackets.</caption>
                <thead className="border-b border-line text-ink">
                  <tr>{["1099 income", "State tax", "Total tax", "Take-home", "Set aside"].map((h) => <th key={h} scope="col" className="p-3">{h}</th>)}</tr>
                </thead>
                <tbody className="money divide-y divide-line">
                  {rows.map((r) => (
                    <tr key={r.gross}>
                      <th scope="row" className="p-3 text-ink">{usd(r.gross)}</th>
                      <td className="p-3 text-cyan">{usd(r.state)}</td>
                      <td className="p-3 text-amber">{usd(r.total)}</td>
                      <td className="p-3 text-take">{usd(r.takeHome)}</td>
                      <td className="p-3">{r.setAside}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
          <section className="mt-8 space-y-3">
            <h2 className="text-xl font-bold">{s.name} filing notes for freelancers</h2>
            <p>{s.note}</p>
            {LOCAL_TAXES[s.abbr] && <p><strong>Local taxes:</strong> {LOCAL_TAXES[s.abbr]}</p>}
            {s.taxRate === 0 ? (
              <p><strong>No income tax advantage:</strong> a freelancer in {s.name} pays no state income tax on self-employment earnings, so there is no state estimated income tax payment to schedule. Federal income tax and the 15.3% self-employment tax still apply.</p>
            ) : (
              <p>File a {s.name} income tax return in addition to your federal return, and check the state&apos;s estimated payment rules. They can differ from the IRS schedule.</p>
            )}
          </section>
          <FaqSection title={`${s.name} freelancer tax questions`} faq={faq} />
          <nav aria-label="Compare neighboring states" className="mt-8">
            <h2 className="text-xl font-bold">{s.abbr === "AK" || s.abbr === "HI" ? "Compare other states" : "Compare neighboring states"}</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {neighbors.map((n) => (
                <li key={n.slug}><Link href={`/calculators/1099-tax-calculator/${n.slug}`} className="pill inline-flex items-center">{n.name} 1099 calculator</Link></li>
              ))}
            </ul>
            <p className="mt-3"><Link className="link" href="/#states">See all 50 states</Link></p>
          </nav>
        </div>
      }
    >
      <TaxCalculator key={s.slug} state={s.slug} />
    </CalculatorPage>
  );
}
