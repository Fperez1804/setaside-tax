"use client";

import { useEffect, useRef, useState } from "react";
import { usd } from "@/lib/tax";

const dollars = (n: number) => usd(Math.round(n) || 0);

/** Counts from the previous value to the new one. */
export function Num({ value, format = dollars }: { value: number; format?: (n: number) => string }) {
  const [shown, setShown] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    const ms = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 250;
    const start = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const k = Math.min(1, Math.max(0, (now - start) / ms));
      from.current += (value - from.current) * k;
      setShown(from.current);
      if (k < 1) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [value]);
  return <>{format(shown)}</>;
}

export const COLORS = { take: "#10b981", se: "#f43f5e", federal: "#f59e0b", state: "#38bdf8", expenses: "#64748b" };

export function Donut({ parts, label }: { parts: { label: string; value: number; color: string }[]; label: string }) {
  const total = parts.reduce((s, p) => s + Math.max(0, p.value), 0);
  const shares = parts.map((p) => (total ? (Math.max(0, p.value) / total) * 100 : 0));
  return (
    <div>
      <div className="relative mx-auto size-44">
        {/* r = 15.9155 makes the circumference 100, so dash lengths are percentages */}
        <svg viewBox="0 0 42 42" className="size-full -rotate-90" aria-hidden>
          <circle cx="21" cy="21" r="15.9155" fill="none" stroke={shares[0] ? parts[0].color : "#1e293b"} strokeWidth="5" />
          {/* the first slice is the ring itself, so there is no seam where the circle starts */}
          {parts.map((p, i) => i > 0 && (
            <circle key={p.label} cx="21" cy="21" r="15.9155" fill="none" stroke={p.color} strokeWidth="5"
              strokeDasharray={`${shares[i]} ${100 - shares[i]}`} strokeDashoffset={-shares.slice(1, i).reduce((a, b) => a + b, 0)}
              className="transition-all duration-500" />
          ))}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="money text-3xl font-bold text-ink"><Num value={shares[0]} format={(n) => `${Math.round(n)}%`} /></span>
          <span className="text-xs">{label}</span>
        </div>
      </div>
      <dl className="mt-4 space-y-1.5 text-sm">
        {parts.map((p, i) => (
          <div key={p.label} className="flex items-center gap-2">
            <span aria-hidden className="size-3 shrink-0 rounded-sm" style={{ background: p.color }} />
            <dt className="mr-auto">{p.label}</dt>
            <dd className="money text-xs">{shares[i].toFixed(1)}%</dd>
            <dd className="money w-20 text-right text-ink"><Num value={p.value} /></dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
