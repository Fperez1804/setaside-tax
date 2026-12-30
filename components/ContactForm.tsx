"use client";

import { useState } from "react";
import { CONTACT_EMAIL } from "@/lib/site-config";

export function ContactForm() {
  const [opened, setOpened] = useState(false);
  // A static site has no server, so the form hands a prefilled message to the visitor's email app.
  function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = `${data.get("message")}\n\nFrom: ${data.get("name")} <${data.get("email")}>`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(String(data.get("subject")))}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }
  return (
    <form onSubmit={send} className="card space-y-4">
      <label className="block font-semibold">Your name<input required name="name" autoComplete="name" className="field mt-1 font-normal" /></label>
      <label className="block font-semibold">Your email<input required type="email" name="email" autoComplete="email" className="field mt-1 font-normal" /></label>
      <label className="block font-semibold">Subject<input required name="subject" className="field mt-1 font-normal" /></label>
      <label className="block font-semibold">Message<textarea required name="message" rows={5} maxLength={1500} className="field mt-1 font-normal" /></label>
      <button type="submit" className="btn">Open in my email app</button>
      <p role="status" className="text-sm text-soft">{opened && `Press send in your email app to finish. If nothing opened, write to ${CONTACT_EMAIL}.`}</p>
    </form>
  );
}
