import Link from "next/link";
import { SITE_URL } from "@/lib/site-config";

export function JsonLd({ data }: { data: object }) {
  const json = JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export type Faq = { q: string; a: string };

export function FaqSection({ title, faq }: { title: string; faq: Faq[] }) {
  return (
    <section className="mt-8 space-y-3 leading-relaxed">
      <h2 className="text-xl font-bold">{title}</h2>
      {faq.map((f) => (
        <details key={f.q} className="faq card !py-3">
          <summary className="flex min-h-11 cursor-pointer list-none items-center gap-3"><h3 className="font-semibold">{f.q}</h3></summary>
          <p className="pt-2">{f.a}</p>
        </details>
      ))}
      <JsonLd data={{ "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
    </section>
  );
}

/** Visible trail plus BreadcrumbList markup. Home is added for you; the last item is the current page. */
export function Breadcrumbs({ trail }: { trail: { name: string; path: string }[] }) {
  const items = [{ name: "Home", path: "/" }, ...trail];
  return (
    <nav aria-label="Breadcrumb" className="mb-4 text-sm">
      <ol className="flex flex-wrap gap-x-2">
        {items.map((c, i) => (
          <li key={c.path} className="flex gap-2">
            {i > 0 && <span aria-hidden>/</span>}
            {i === items.length - 1 ? <span aria-current="page" className="text-ink">{c.name}</span> : <Link href={c.path} className="hover:text-cyan">{c.name}</Link>}
          </li>
        ))}
      </ol>
      <JsonLd data={{ "@type": "BreadcrumbList", itemListElement: items.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${SITE_URL}${c.path === "/" ? "" : c.path}` })) }} />
    </nav>
  );
}
