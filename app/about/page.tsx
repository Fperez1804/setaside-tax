import { Breadcrumbs } from "@/components/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, UPDATED } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About",
  description: "What SetAside is, how the calculators work and how the site is funded.",
  alternates: { canonical: "/about" },
};

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl space-y-4 leading-relaxed [&_h2]:pt-4 [&_h2]:text-xl [&_h2]:font-bold [&_ul]:list-disc [&_ul]:pl-6">
      <Breadcrumbs trail={[{ name: "About", path: "/about" }]} />
      <h1 className="text-3xl font-extrabold text-ink">About</h1>
      <p>{SITE_NAME} builds free tax and rate calculators for US freelancers, contractors, gig drivers and side hustlers. The goal is simple: show you what to save before a tax deadline does.</p>
      <h2>How we calculate</h2>
      <p>Federal figures come from the IRS and Social Security Administration inflation adjustments for tax year 2027. State results use a single planning rate per state. Everything runs in your browser, and what you type is not sent to us.</p>
      <h2>How we are funded</h2>
      <p>The site is supported by Google AdSense display advertising. We do not use affiliate links or sell tax products.</p>
      <h2>What we are not</h2>
      <p>We are not a CPA firm, a tax preparer or a government agency. See our <Link className="link" href="/disclaimer">tax disclaimer</Link>.</p>
      <h2>Found a mistake?</h2>
      <p>Tax rules change often. <Link className="link" href="/contact">Tell us</Link> and include the source if you have one. Last reviewed {UPDATED}.</p>
    </div>
  );
}
