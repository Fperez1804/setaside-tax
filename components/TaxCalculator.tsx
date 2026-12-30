"use client";

import Link from "next/link";
import { calc1099, usd } from "@/lib/tax";
import { Expenses, Layout, Presets, Rows, Selects, Slider, rateOf, useProfile, useWriteOffs } from "./fields";
import { COLORS, Donut, Num } from "./visuals";

export function TaxCalculator({ state }: { state?: string }) {
  const [p, set] = useProfile({ gross: 75_000, expenses: 8_000, state: state ?? "texas", status: "single" }, Boolean(state));
  const writeOffs = useWriteOffs();
  const expenses = p.expenses + writeOffs.extra;
  const r = calc1099(p.gross, expenses, rateOf(p.state), p.status);
  const query = { gross: p.gross, expenses, state: p.state, status: p.status };
  return (
    <Layout
      inputs={
        <>
          <Presets onPick={(s) => { set({ gross: s.gross, expenses: s.expenses }); writeOffs.setOn(s.chips); }} />
          <div className="card space-y-5">
            <Slider label="Gross 1099 income" value={p.gross} onChange={(gross) => set({ gross })} max={300_000} />
            <Expenses value={p.expenses} onChange={(expenses) => set({ expenses })} writeOffs={writeOffs} />
            <Selects state={p.state} status={p.status} onChange={set} />
          </div>
          <div className="card">
            <h2 className="mb-2 text-lg font-bold">How the estimate is built</h2>
            <Rows rows={[
              ["Net profit", usd(r.net)],
              ["Self-employment base (92.35%)", usd(r.seBase)],
              ["Social Security (12.4%)", usd(r.socialSecurity)],
              ["Medicare (2.9%)", usd(r.medicare)],
              ...(r.addlMedicare ? [["Additional Medicare (0.9%)", usd(r.addlMedicare)] as [string, string]] : []),
              ["Deductible half of SE tax", usd(r.halfSe)],
              ["Qualified business income deduction", usd(r.qbi)],
              ["Federal taxable income", usd(r.taxable)],
              ["Federal income tax", usd(r.federal)],
              [`State income tax (${(rateOf(p.state) * 100).toFixed(2)}% planning rate)`, usd(r.state)],
            ]} />
          </div>
        </>
      }
      summary={
        <>
          <div>
            <p>Net take-home pay</p>
            <p className="money text-5xl font-bold text-take"><Num value={r.takeHome} /></p>
            <p className="mt-1">Set aside <strong className="money">{r.setAside}%</strong> of every payment</p>
          </div>
          <Donut label="you keep" parts={[
            { label: "Take-home", value: r.takeHome, color: COLORS.take },
            { label: "SE tax (15.3%)", value: r.seTax, color: COLORS.se },
            { label: "Federal tax", value: r.federal, color: COLORS.federal },
            { label: "State tax", value: r.state, color: COLORS.state },
          ]} />
          <Rows rows={[["Estimated total tax", usd(r.total)], ["Deducted expenses", usd(expenses)]]} />
          <Link className="btn w-full text-center" href={{ pathname: "/calculators/quarterly-tax-calculator", query }}>See your 4 IRS quarterly payment dates ({usd((r.seTax + r.federal) / 4)}/quarter federal) →</Link>
        </>
      }
    />
  );
}
