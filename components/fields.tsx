"use client";

import { useEffect, useId, useState } from "react";
import { STATES } from "@/data/us-states";
import { STATUSES, usd, type Status } from "@/lib/tax";

export function Slider({ label, value, onChange, max, step = 500, min = 0, money = true, hint }: {
  label: string; value: number; onChange: (n: number) => void; max: number; step?: number; min?: number; money?: boolean; hint?: string;
}) {
  const id = useId();
  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={id} className="font-semibold text-ink">{label}</label>
        <span className="flex w-40 shrink-0 items-center rounded-lg border border-line bg-well px-3 text-ink focus-within:border-cyan">
          {money && <span aria-hidden className="money text-soft">$</span>}
          <input
            id={id}
            inputMode="numeric"
            className="money min-h-11 w-full min-w-0 bg-transparent text-right"
            value={value.toLocaleString("en-US")}
            onChange={(e) => onChange(Math.min(Number(e.target.value.replace(/\D/g, "")), money ? 10_000_000 : max))}
          />
        </span>
      </div>
      <input type="range" aria-label={`${label} slider`} aria-valuetext={money ? usd(value) : value.toLocaleString("en-US")} className="w-full" style={{ "--fill": `${max > min ? ((Math.min(value, max) - min) / (max - min)) * 100 : 0}%` } as React.CSSProperties} min={min} max={max} step={step} value={Math.min(value, max)} onChange={(e) => onChange(Number(e.target.value))} />
      {hint && <p className="text-sm text-soft">{hint}</p>}
    </div>
  );
}

export type Profile = { gross: number; expenses: number; state: string; status: Status };

export function Selects({ state, status, onChange }: { state: string; status: Status; onChange: (p: Partial<Profile>) => void }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <label className="font-semibold text-ink">State
        <select autoComplete="off" className="field mt-1 font-normal" value={state} onChange={(e) => onChange({ state: e.target.value })}>
          {STATES.map((s) => <option key={s.slug} value={s.slug}>{s.name}</option>)}
        </select>
      </label>
      <label className="font-semibold text-ink">Filing status
        <select autoComplete="off" className="field mt-1 font-normal" value={status} onChange={(e) => onChange({ status: e.target.value as Status })}>
          {Object.entries(STATUSES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
      </label>
    </div>
  );
}

export const rateOf = (slug: string) => STATES.find((s) => s.slug === slug)?.taxRate ?? 0;

/** Form state, pre-filled from ?gross=&expenses=&state=&status= so calculators can hand off values. */
export function useProfile(initial: Profile, lockState = false) {
  const [profile, setProfile] = useState(initial);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const next: Partial<Profile> = {};
    for (const key of ["gross", "expenses"] as const) {
      const n = Number(q.get(key) ?? NaN);
      if (Number.isFinite(n) && n >= 0) next[key] = Math.min(Math.round(n), 10_000_000);
    }
    const state = q.get("state");
    if (!lockState && STATES.some((s) => s.slug === state)) next.state = state!;
    const status = q.get("status");
    if (status && Object.hasOwn(STATUSES, status)) next.status = status as Status;
    // The URL only exists in the browser; the static HTML has to render the defaults first.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (Object.keys(next).length) setProfile((p) => ({ ...p, ...next }));
  }, [lockState]);
  return [profile, (patch: Partial<Profile>) => setProfile((p) => ({ ...p, ...patch }))] as const;
}

export function Rows({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="divide-y divide-line">
      {rows.map(([k, v]) => (
        <div key={k} className="flex justify-between gap-4 py-2">
          <dt>{k}</dt>
          <dd className="money text-right font-medium text-ink">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Layout({ inputs, summary }: { inputs: React.ReactNode; summary: React.ReactNode }) {
  return (
    <div className="grid items-start gap-6 md:grid-cols-[minmax(0,1fr)_20rem] lg:grid-cols-[minmax(0,1fr)_24rem]">
      <div className="min-w-0 space-y-6">{inputs}</div>
      <div className="card space-y-4 lg:sticky lg:top-8 lg:max-h-[calc(100vh-4rem)] lg:overflow-y-auto">{summary}</div>
    </div>
  );
}

const CHIPS = [
  { id: "office", label: "Home Office", amount: 1_500 },
  // $7,000 is a round planning figure; 10,000 miles at the 2027 rate (MILEAGE_RATE) is $7,650.
  { id: "mileage", label: "10k Business Miles", amount: 7_000 },
  { id: "phone", label: "Phone & Internet", amount: 1_200 },
  { id: "laptop", label: "Laptop & Software", amount: 2_000 },
];

export type Scenario = { label: string; gross: number; expenses: number; chips: string[] };

const SCENARIOS: (Scenario & { emoji: string })[] = [
  { emoji: "🚗", label: "Uber / DoorDash ($48,000)", gross: 48_000, expenses: 12_500, chips: [] },
  { emoji: "💻", label: "Freelance Dev / Designer ($95,000)", gross: 95_000, expenses: 6_500, chips: [] },
  { emoji: "🎨", label: "Content Creator ($32,000)", gross: 32_000, expenses: 4_200, chips: [] },
  { emoji: "🏢", label: "Independent Consultant ($160,000)", gross: 160_000, expenses: 14_000, chips: [] },
];

export function Presets({ onPick, note }: { onPick: (s: Scenario) => void; note?: string }) {
  return (
    <div>
      <p className="mb-2 text-sm">{note ?? "Try a real-life scenario:"}</p>
      <div className="flex flex-wrap gap-2">
        {SCENARIOS.map((s) => (
          <button key={s.label} type="button" className="pill" onClick={() => onPick(s)}>
            <span aria-hidden>{s.emoji} </span>{s.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/** Slider amount plus whichever write-off chips are switched on. */
export function useWriteOffs() {
  const [on, setOn] = useState<string[]>([]);
  const extra = CHIPS.filter((c) => on.includes(c.id)).reduce((s, c) => s + c.amount, 0);
  const toggle = (id: string) => setOn((v) => (v.includes(id) ? v.filter((x) => x !== id) : [...v, id]));
  return { on, extra, toggle, setOn };
}

export function Expenses({ value, onChange, writeOffs, max = 100_000 }: {
  value: number; onChange: (n: number) => void; writeOffs: ReturnType<typeof useWriteOffs>; max?: number;
}) {
  return (
    <div className="space-y-3">
      <Slider label="Business expenses" value={value} onChange={onChange} max={max} step={250} hint="Add write-offs below only if they are not already in this amount." />
      <div role="group" aria-label="Tax-saving write-offs" className="flex flex-wrap gap-2">
        {CHIPS.map((c) => (
          <button key={c.id} type="button" className="pill" aria-pressed={writeOffs.on.includes(c.id)} onClick={() => writeOffs.toggle(c.id)}>
            {writeOffs.on.includes(c.id) ? "✓" : "+"} {c.label} <span className="money">{usd(c.amount)}</span>
          </button>
        ))}
      </div>
      <p className="text-sm">Total deducted: <span className="money text-ink">{usd(value + writeOffs.extra)}</span></p>
    </div>
  );
}
