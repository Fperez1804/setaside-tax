"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { CALCULATORS, SITE_NAME } from "@/lib/site-config";

const links = [
  ...CALCULATORS.map((c, i) => ({ href: c.href, label: ["1099 Tax", "Quarterly", "Hourly Rate", "1099 vs. W-2"][i] })),
  { href: "/guides", label: "Guides" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="border-b border-line bg-canvas" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <nav aria-label="Main" className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between px-6 py-2">
        <Link href="/" onClick={() => setOpen(false)} className="flex min-h-11 items-center text-lg font-extrabold text-ink">{SITE_NAME}</Link>
        <button type="button" aria-expanded={open} aria-controls="main-menu" onClick={() => setOpen(!open)}
          className="min-h-11 cursor-pointer rounded-lg border border-line px-4 text-sm font-semibold text-ink md:hidden">
          Menu
        </button>
        <ul id="main-menu" className={`${open ? "flex" : "hidden"} w-full flex-col pt-2 md:flex md:w-auto md:flex-row md:pt-0`}>
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                aria-current={path === l.href ? "page" : undefined}
                className="flex min-h-11 items-center rounded-lg px-2 text-sm font-medium hover:bg-raised hover:text-ink aria-[current=page]:text-cyan aria-[current=page]:underline aria-[current=page]:underline-offset-8 lg:px-3"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
