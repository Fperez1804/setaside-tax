"use client";

import Link from "next/link";
import { useState } from "react";
import { calc1099, usd } from "@/lib/tax";
import { Expenses, Layout, Presets, Rows, Selects, Slider, rateOf, useProfile, useWriteOffs } from "./fields";
import { COLORS, Donut, Num } from "./visuals";

const DEADLINES = [
  { date: "April 15, 2027", covers: "Income from January 1 to March 31" },
  { date: "June 15, 2027", covers: "Income from April 1 to May 31" },
  { date: "September 15, 2027", covers: "Income from June 1 to August 31" },
  { date: "January 15, 2028", covers: "Income from September 1 to December 31. Falls on a weekend before a holiday, so the deadline moves to January 18." },
];

export function QuarterlyCalculator() {
  const [p, set] = useProfile({ gross: 75_000, expenses: 8_000, state: "texas", status: "single" });
  const [paid, setPaid] = useState(0);
  const writeOffs = useWriteOffs();
  const expenses = p.expenses + writeOffs.extra;
  const r = calc1099(p.gross, expenses, rateOf(p.state), p.status);
  const federal = Math.max(0, r.seTax + r.federal - paid);
  return (
    <Layout
      inputs={
        <>
          <Presets onPick={(s) => { set({ gross: s.gross, expenses: s.expenses }); writeOffs.setOn(s.chips); }} />
          <div className="card space-y-5">
            <Slider label="Gross 1099 income" value={p.gross} onChange={(gross) => set({ gross })} max={300_000} />
            <Expenses value={p.expenses} onChange={(expenses) => set({ expenses })} writeOffs={writeOffs} />
            <Slider label="Federal tax already withheld" value={paid} onChange={setPaid} max={50_000} step={250} hint="From a W-2 job or a spouse's paycheck." />
            <Selects state={p.state} status={p.status} onChange={set} />
          </div>
          <ol className="space-y-3">
            {DEADLINES.map((d) => (
              <li key={d.date} className="card flex flex-wrap items-center justify-between gap-3">
                <div className="max-w-md">
                  <h2 className="font-bold">{d.date}</h2>
                  <p className="text-sm text-soft">{d.covers}</p>
                </div>
                <div className="text-right">
                  <p className="money text-2xl font-bold text-amber"><Num value={federal / 4} /></p>
                  <p className="text-sm text-soft">federal{r.state > 0 && <>, plus <span className="money">{usd(r.state / 4)}</span> state</>}</p>
                </div>
              </li>
            ))}
          </ol>
        </>
      }
      summary={
        <>
          <div>
            <p className="text-soft">Each federal payment</p>
            <p className="money text-4xl font-bold text-amber"><Num value={federal / 4} /></p>
            <p className="mt-1 text-sm text-soft">{federal < 1000 ? "You expect to owe under $1,000 federally, so estimated payments are generally not required." : "Four equal installments."}</p>
          </div>
          <Rows rows={[["Self-employment tax", usd(r.seTax)], ["Federal income tax", usd(r.federal)], ["Already withheld", usd(paid)], ["Federal still to pay", usd(federal)], ["State tax for the year", usd(r.state)]]} />
          <Donut label="you keep" parts={[
            { label: "Take-home", value: r.takeHome, color: COLORS.take },
            { label: "SE tax (15.3%)", value: r.seTax, color: COLORS.se },
            { label: "Federal tax", value: r.federal, color: COLORS.federal },
            { label: "State tax", value: r.state, color: COLORS.state },
          ]} />
          <Link className="btn w-full text-center" href={{ pathname: "/calculators/hourly-rate-calculator", query: { target: Math.max(0, Math.round(r.takeHome)), expenses, state: p.state, status: p.status } }}>Find the hourly rate that keeps {usd(Math.max(0, r.takeHome))} a year →</Link>
        </>
      }
    />
  );
}
