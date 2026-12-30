"use client";

import Link from "next/link";
import { useState } from "react";
import { calc1099, calcW2, grossFor, usd } from "@/lib/tax";
import { Expenses, Layout, Presets, Rows, Selects, Slider, rateOf, useProfile, useWriteOffs } from "./fields";
import { COLORS, Donut, Num } from "./visuals";

export function CompareCalculator() {
  const [p, set] = useProfile({ gross: 100_000, expenses: 6_000, state: "texas", status: "single" });
  const [salary, setSalary] = useState(80_000);
  const [benefits, setBenefits] = useState(9_000);
  const rate = rateOf(p.state);
  const writeOffs = useWriteOffs();
  const expenses = p.expenses + writeOffs.extra;
  const w2 = calcW2(salary, rate, p.status);
  const c = calc1099(p.gross, expenses, rate, p.status);
  const w2Value = w2.takeHome + benefits;
  const diff = c.takeHome - w2Value;
  const even = grossFor(w2Value, expenses, rate, p.status);
  const sides = [
    { title: "W-2 employee", rows: [["Pay", usd(salary)], ["Payroll tax (FICA)", usd(w2.fica)], ["Federal income tax", usd(w2.federal)], ["State income tax", usd(w2.state)], ["Benefits value", usd(benefits)], ["Total value", usd(w2Value)]],
      bar: [w2.total, w2.takeHome, 0] },
    { title: "1099 contractor", rows: [["Pay", usd(p.gross)], ["Self-employment tax", usd(c.seTax)], ["Federal income tax", usd(c.federal)], ["State income tax", usd(c.state)], ["Business expenses", usd(expenses)], ["Total value", usd(c.takeHome)]],
      bar: [c.total, c.takeHome, expenses] },
  ];
  return (
    <Layout
      inputs={
        <>
          <Presets onPick={(s) => { setSalary(Math.round(s.gross * 0.8)); set({ gross: s.gross, expenses: s.expenses }); writeOffs.setOn(s.chips); }} />
          <div className="card space-y-5">
            <Slider label="W-2 salary" value={salary} onChange={setSalary} max={300_000} />
            <Slider label="W-2 benefits per year" value={benefits} onChange={setBenefits} max={50_000} step={250} hint="Employer health premiums, 401(k) match and paid extras." />
            <Slider label="1099 contract income" value={p.gross} onChange={(gross) => set({ gross })} max={400_000} />
            <Expenses value={p.expenses} onChange={(expenses) => set({ expenses })} writeOffs={writeOffs} max={80_000} />
            <Selects state={p.state} status={p.status} onChange={set} />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {sides.map((s) => (
              <section key={s.title} className="card space-y-3">
                <h2 className="text-lg font-bold">{s.title}</h2>
                <Rows rows={s.rows as [string, string][]} />
                <Donut label="kept" parts={[
                  { label: "Take-home", value: s.bar[1], color: COLORS.take },
                  { label: "Taxes", value: s.bar[0], color: COLORS.se },
                  { label: "Expenses", value: s.bar[2], color: COLORS.expenses },
                ]} />
              </section>
            ))}
          </div>
        </>
      }
      summary={
        <>
          <div>
            <p>{diff >= 0 ? "The 1099 contract is ahead by" : "The W-2 job is ahead by"}</p>
            <p className={`money text-4xl font-bold ${diff >= 0 ? "text-take" : "text-cyan"}`}><Num value={Math.abs(diff)} /></p>
            <p className="text-sm">per year</p>
          </div>
          <Rows rows={[["W-2 total value", usd(w2Value)], ["1099 total value", usd(c.takeHome)], ["1099 income to break even", usd(even)]]} />
          <Link className="btn w-full text-center" href={{ pathname: "/calculators/1099-tax-calculator", query: { gross: p.gross, expenses, state: p.state, status: p.status } }}>See the tax breakdown on {usd(p.gross)} of 1099 income →</Link>
        </>
      }
    />
  );
}
