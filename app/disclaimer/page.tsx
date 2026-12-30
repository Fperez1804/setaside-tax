import { Breadcrumbs } from "@/components/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, UPDATED } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Tax Disclaimer",
  description: "SetAside calculators and guides are educational estimates, not tax advice.",
  alternates: { canonical: "/disclaimer" },
};

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl space-y-4 leading-relaxed [&_h2]:pt-4 [&_h2]:text-xl [&_h2]:font-bold [&_ul]:list-disc [&_ul]:pl-6">
      <Breadcrumbs trail={[{ name: "Tax Disclaimer", path: "/disclaimer" }]} />
      <h1 className="text-3xl font-extrabold text-ink">Tax Disclaimer</h1>
      <p>Everything on {SITE_NAME} is for general education. It is not tax, legal, accounting or financial advice, and using the site creates no professional relationship.</p>
      <h2>Estimates have limits</h2>
      <p>The calculators simplify the law. Among other things they:</p>
      <ul>
        <li>use one planning rate for each state instead of its brackets, deductions and credits;</li>
        <li>leave out local, city, county and business-level taxes;</li>
        <li>assume the federal standard deduction and no tax credits;</li>
        <li>leave out retirement contributions, the self-employed health insurance deduction and the tips deduction;</li>
        <li>treat higher-income businesses as service businesses for the qualified business income deduction.</li>
      </ul>
      <p>Actual tax can be materially higher or lower.</p>
      <h2>Verify before acting</h2>
      <p>Check current rules with the IRS or your state revenue department, or ask a CPA or enrolled agent, before filing, paying or making business decisions. You are responsible for your returns and payments.</p>
      <p>Information was last reviewed {UPDATED} and may have changed since. To the extent permitted by law, we are not liable for losses from relying on this site. Questions: <Link className="link" href="/contact">contact us</Link>.</p>
    </div>
  );
}
