import { Breadcrumbs } from "@/components/seo";
import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { CONTACT_EMAIL } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact",
  description: "Send SetAside a correction, question or privacy request.",
  alternates: { canonical: "/contact" },
};

export default function Page() {
  return (
    <div className="mx-auto max-w-xl space-y-4">
      <Breadcrumbs trail={[{ name: "Contact", path: "/contact" }]} />
      <h1 className="text-3xl font-extrabold text-ink">Contact</h1>
      <p className="leading-relaxed">Send a correction, question or privacy request. You can also email <a className="link" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. We can&apos;t give personal tax advice.</p>
      <ContactForm />
    </div>
  );
}
