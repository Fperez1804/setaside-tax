"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { calc1099, grossFor, usd } from "@/lib/tax";
import { Expenses, Layout, Presets, Rows, Selects, Slider, rateOf, useProfile, useWriteOffs } from "./fields";
import { COLORS, Donut, Num } from "./visuals";

export function HourlyCalculator() {
  const [p, set] = useProfile({ gross: 0, expenses: 6_000, state: "texas", status: "single" });
  const [target, setTarget] = useState(65_000);
  useEffect(() => {
    const n = Number(new URLSearchParams(window.location.search).get("target") ?? NaN);
    // The URL only exists in the browser; the static HTML has to render the default first.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (Number.isFinite(n) && n >= 0) setTarget(Math.min(Math.round(n), 10_000_000));
  }, []);
  const [vacation, setVacation] = useState(4);
  const [hours, setHours] = useState(25);
  const writeOffs = useWriteOffs();
  const expenses = p.expenses + writeOffs.extra;
  const gross = grossFor(target, expenses, rateOf(p.state), p.status);
  const r = calc1099(gross, expenses, rateOf(p.state), p.status);
  const billable = hours * (52 - vacation);
  const rate = billable > 0 ? Math.ceil(gross / billable) : 0;
  return (
    <Layout
      inputs={
        <>
        <Presets note="Pick a scenario to set your take-home goal and write-offs:" onPick={(s) => { setTarget(s.gross); set({ expenses: s.expenses }); writeOffs.setOn(s.chips); }} />
        <div className="card space-y-5">
          <Slider label="Yearly take-home goal" value={target} onChange={setTarget} max={250_000} step={1000} hint="What you want left after expenses and taxes." />
          <Expenses value={p.expenses} onChange={(expenses) => set({ expenses })} writeOffs={writeOffs} max={60_000} />
          <Slider label="Vacation, holiday and sick weeks" value={vacation} onChange={setVacation} max={20} step={1} money={false} />
          <Slider label="Billable hours per week" value={hours} onChange={setHours} max={60} step={1} money={false} hint="Most full-time freelancers bill 20 to 30 of their working hours." />
          <Selects state={p.state} status={p.status} onChange={set} />
        </div>
        </>
      }
      summary={
        <>
          <div>
            <p>Charge at least</p>
            <p className="money text-5xl font-bold text-take">{billable > 0 ? <><Num value={rate} />/hr</> : "n/a"}</p>
            {billable <= 0 && <p className="text-sm text-coral">Add billable hours above zero to get a rate.</p>}
          </div>
          <Rows rows={[["Revenue you need", usd(gross)], ["Billable hours a year", billable.toLocaleString("en-US")], ["Day rate (8 hours)", usd(rate * 8)], ["Estimated total tax", usd(r.total)]]} />
          <Donut label="you keep" parts={[
            { label: "Take-home", value: r.takeHome, color: COLORS.take },
            { label: "SE tax (15.3%)", value: r.seTax, color: COLORS.se },
            { label: "Federal tax", value: r.federal, color: COLORS.federal },
            { label: "State tax", value: r.state, color: COLORS.state },
          ]} />
          <Link className="btn w-full text-center" href={{ pathname: "/calculators/1099-vs-w2-calculator", query: { gross: Math.round(gross), expenses, state: p.state, status: p.status } }}>Compare {usd(gross)} on a 1099 with a W-2 salary →</Link>
        </>
      }
    />
  );
}
