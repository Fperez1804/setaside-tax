import Link from "next/link";
import { GUIDES } from "@/data/guides";
import { CALCULATORS, LEGAL, SITE_NAME, TAX_YEAR } from "@/lib/site-config";

export function Footer() {
  const columns = [
    { title: "Calculators", links: CALCULATORS },
    { title: "Guides", links: GUIDES.map((g) => ({ href: `/guides/${g.slug}`, name: g.short })) },
    { title: "Company", links: [...LEGAL, { href: "/guides", name: "All guides" }] },
  ];
  return (
    <footer className="mt-12 border-t border-line bg-well">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-10 sm:grid-cols-3">
        {columns.map((c) => (
          <div key={c.title}>
            <h2 className="mb-2 font-bold">{c.title}</h2>
            <ul>
              {c.links.map((l) => (
                <li key={l.href}><Link href={l.href} className="inline-block py-2 text-sm hover:text-cyan hover:underline">{l.name}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mx-auto max-w-6xl border-t border-line px-6 py-6 text-sm">
        {SITE_NAME} provides {TAX_YEAR} estimates for education only, not tax, legal or financial advice. We are not affiliated with the IRS or any state agency.
      </p>
    </footer>
  );
}
