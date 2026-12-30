import { Breadcrumbs } from "@/components/seo";
import type { Metadata } from "next";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How SetAside handles data, cookies, Google AdSense and California privacy rights.",
  alternates: { canonical: "/privacy-policy" },
};

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl space-y-4 leading-relaxed [&_h2]:pt-4 [&_h2]:text-xl [&_h2]:font-bold [&_ul]:list-disc [&_ul]:pl-6">
      <Breadcrumbs trail={[{ name: "Privacy Policy", path: "/privacy-policy" }]} />
      <h1 className="text-3xl font-extrabold text-ink">Privacy Policy</h1>
      <p>Effective December 30, 2026. This policy explains what happens to information when you use {SITE_NAME}.</p>
      <h2>Calculator inputs</h2>
      <p>Calculations run in your browser. We do not receive or store the income or expense figures you enter. When you move between calculators, some values are placed in the page address so they can be carried over; that address can appear in your browser history, in hosting logs and to advertising services on the page.</p>
      <h2>Information collected automatically</h2>
      <p>Our hosting provider may process IP address, browser type, device information and pages requested to deliver and protect the site.</p>
      <h2>Analytics</h2>
      <p>We use Cloudflare Web Analytics to see how the site is used and how fast it loads. It is privacy-first analytics that does not use cookies or local storage and does not track you across websites. Read <a className="link" href="https://www.cloudflare.com/web-analytics/" rel="noopener noreferrer">about Cloudflare Web Analytics</a>.</p>
      <h2>Contact messages</h2>
      <p>The contact form opens your own email app. We receive your address and message only if you send it, and use them to reply.</p>
      <h2>Cookies and Google AdSense</h2>
      <ul>
        <li>Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this site or other websites.</li>
        <li>Google&apos;s advertising cookies enable it and its partners to serve ads based on your visits to this and other sites on the internet.</li>
        <li>You can opt out of personalized advertising in <a className="link" href="https://adssettings.google.com" rel="noopener noreferrer">Google Ads Settings</a>, or opt out of some third-party vendors at <a className="link" href="https://www.aboutads.info/choices/" rel="noopener noreferrer">aboutads.info</a>.</li>
        <li>Read <a className="link" href="https://policies.google.com/technologies/partner-sites" rel="noopener noreferrer">how Google uses information from sites that use its services</a>.</li>
      </ul>
      <p>You can also block or delete cookies in your browser settings.</p>
      <h2>California privacy rights (CCPA/CPRA)</h2>
      <p>California residents may request to know, access, correct or delete personal information, and may opt out of its sale or sharing. We do not sell personal information for money. Use of advertising cookies may count as sharing for cross-context behavioral advertising. To opt out, use the Google settings above, enable Global Privacy Control in a supporting browser, or email us. We will not discriminate against you for exercising these rights.</p>
      <p>Categories that may be processed by us or our advertising partners include identifiers (such as IP address and cookie IDs), internet activity and approximate location.</p>
      <h2>Other US states</h2>
      <p>Residents of states with similar privacy laws may make the same requests by email.</p>
      <h2>Children</h2>
      <p>This site is not directed to children under 13, and we do not knowingly collect their information.</p>
      <h2>Changes and contact</h2>
      <p>We may update this policy and will change the date above. Questions or requests: <a className="link" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
    </div>
  );
}
