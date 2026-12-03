"use client";

import { useState, type FormEvent } from "react";
import { profile } from "@/lib/data";

// No mail server needed: opens the visitor's email client with the message pre-filled.
export function ContactForm() {
  const [error, setError] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") ?? "").trim();
    const email = String(f.get("email") ?? "").trim();
    const message = String(f.get("message") ?? "").trim();
    if (!name || !/^\S+@\S+\.\S+$/.test(email) || message.length < 10) {
      setError("Please add your name, a valid email and a message of at least 10 characters.");
      return;
    }
    setError("");
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }

  const field = "w-full rounded-xl border border-line bg-surface px-4 py-3 text-white placeholder:text-muted/60 outline-none transition-colors focus:border-accent";

  return (
    <form onSubmit={onSubmit} noValidate className="card space-y-4 p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm text-muted">
          Name
          <input name="name" className={`${field} mt-2`} placeholder="Your name" />
        </label>
        <label className="block text-sm text-muted">
          Email
          <input name="email" type="email" className={`${field} mt-2`} placeholder="you@company.com" />
        </label>
      </div>
      <label className="block text-sm text-muted">
        Message
        <textarea name="message" rows={5} className={`${field} mt-2 resize-none`} placeholder="Tell me about the role or project…" />
      </label>
      {error && <p className="text-sm text-red-400">{error}</p>}
      <button type="submit" className="w-full rounded-xl bg-white py-3 text-sm font-medium text-black transition-opacity hover:opacity-90">
        Send message
      </button>
    </form>
  );
}
