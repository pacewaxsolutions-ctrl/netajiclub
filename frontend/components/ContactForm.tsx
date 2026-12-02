"use client";

import { useState } from "react";
import { API_URL } from "@/lib/api";

const input =
  "mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none focus:ring-1 focus:ring-emerald-600";

export default function ContactForm() {
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch(`${API_URL}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form).entries())),
      });
      const data = await res.json();
      setStatus({ ok: res.ok, text: data.message ?? "Something went wrong." });
      if (res.ok) form.reset();
    } catch {
      setStatus({ ok: false, text: "Could not reach the server." });
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <label className="block text-sm font-medium">
        Name
        <input name="name" required className={input} />
      </label>
      <label className="block text-sm font-medium">
        Email
        <input type="email" name="email" required className={input} />
      </label>
      <label className="block text-sm font-medium">
        Subject
        <input name="subject" required className={input} />
      </label>
      <label className="block text-sm font-medium">
        Message
        <textarea name="message" rows={5} required className={input} />
      </label>
      {status && (
        <p className={status.ok ? "text-emerald-700" : "text-red-600"}>{status.text}</p>
      )}
      <button
        disabled={loading}
        className="rounded-lg bg-emerald-600 px-6 py-3 font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
      >
        {loading ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
