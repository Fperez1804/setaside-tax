"use client";

import Link from "next/link";
import { useState } from "react";
import { calc1099 } from "@/lib/tax";
import { Slider } from "./fields";
import { COLORS, Donut } from "./visuals";

export function HeroEstimate() {
  const [gross, setGross] = useState(60_000);
  const r = calc1099(gross, 0, 0, "single");
  return (
    <div className="card space-y-4">
      <Slider label="1099 income this year" value={gross} onChange={setGross} min={5_000} max={500_000} step={1000} />
      <Donut label="you keep" parts={[
        { label: "Take-home", value: r.takeHome, color: COLORS.take },
        { label: "SE tax (15.3%)", value: r.seTax, color: COLORS.se },
        { label: "Federal tax", value: r.federal, color: COLORS.federal },
      ]} />
      <p className="text-sm">Single filer, no expenses, federal tax only. Set aside <strong className="money">{r.setAside}%</strong>.</p>
      <Link className="btn w-full" href={{ pathname: "/calculators/1099-tax-calculator", query: { gross } }}>Add my state and expenses</Link>
    </div>
  );
}
