"use client";

import { useEffect, useRef } from "react";

const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
const slot = process.env.NEXT_PUBLIC_ADSENSE_SLOT;

/** Fixed height whether or not an ad fills, so nothing below ever shifts. */
export function AdSlot({ id, minHeight = 250 }: { id: string; minHeight?: number }) {
  const pushed = useRef(false);
  useEffect(() => {
    if (!client || !slot || pushed.current) return;
    pushed.current = true;
    const w = window as unknown as { adsbygoogle?: object[] };
    (w.adsbygoogle ||= []).push({});
  }, []);
  return (
    <aside id={`ad-${id}`} aria-label="Advertisement" className="my-8 w-full">
      <p className="mb-1 text-center text-[10px] uppercase tracking-widest text-soft">Advertisement</p>
      <div style={{ height: minHeight, minHeight }} className="overflow-hidden rounded-2xl border border-white/6 bg-well">
        {client && slot && (
          <ins className="adsbygoogle" style={{ display: "block", width: "100%", height: minHeight }} data-ad-client={client} data-ad-slot={slot} />
        )}
      </div>
    </aside>
  );
}
