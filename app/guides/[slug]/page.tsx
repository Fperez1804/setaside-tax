import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/AdSlot";
import { Breadcrumbs, FaqSection } from "@/components/seo";
import { GUIDES } from "@/data/guides";
import { CALCULATORS, UPDATED } from "@/lib/site-config";

export const dynamicParams = false;
export const generateStaticParams = () => GUIDES.map((g) => ({ slug: g.slug }));

const find = (slug: string) => GUIDES.find((g) => g.slug === slug) ?? notFound();

export async function generateMetadata({ params }: PageProps<"/guides/[slug]">): Promise<Metadata> {
  const g = find((await params).slug);
  return { title: g.title, description: g.description, alternates: { canonical: `/guides/${g.slug}` } };
}

export default async function Page({ params }: PageProps<"/guides/[slug]">) {
  const g = find((await params).slug);
  return (
    <article className="mx-auto max-w-3xl text-lg leading-relaxed">
      <Breadcrumbs trail={[{ name: "Guides", path: "/guides" }, { name: g.short, path: `/guides/${g.slug}` }]} />
      <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{g.title}</h1>
      <p className="mt-2 text-sm text-soft">Reviewed {UPDATED}. Educational information, not tax advice.</p>
      <p className="mt-6">{g.intro}</p>
      {g.sections.map((s, i) => (
        <section key={s.h} className="mt-8 space-y-4">
          <h2 className="text-2xl font-bold">{s.h}</h2>
          {s.p.map((t) => <p key={t}>{t}</p>)}
          {s.list && <ul className="list-disc space-y-2 pl-6">{s.list.map((t) => <li key={t}>{t}</li>)}</ul>}
          {i === 0 && <AdSlot id={`guide-${g.slug}`} />}
        </section>
      ))}
      <FaqSection title="Common questions" faq={g.faq} />
      <nav aria-label="Related" className="card mt-10">
        <h2 className="font-bold">Run your own numbers</h2>
        <ul className="mt-2 list-disc pl-5 text-base">
          {CALCULATORS.map((c) => <li key={c.href}><Link className="link" href={c.href}>{c.name}</Link></li>)}
        </ul>
        <h2 className="mt-4 font-bold">Keep reading</h2>
        <ul className="mt-2 list-disc pl-5 text-base">
          {GUIDES.filter((o) => o.slug !== g.slug).slice(0, 3).map((o) => <li key={o.slug}><Link className="link" href={`/guides/${o.slug}`}>{o.title}</Link></li>)}
        </ul>
      </nav>
      <AdSlot id="guide-bottom" />
    </article>
  );
}
