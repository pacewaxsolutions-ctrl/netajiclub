"use client";

import { useState } from "react";
import { API_URL } from "@/lib/api";

type Errors = Record<string, string[]>;

const input =
  "mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500";

const groups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export default function MemberForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const body: Record<string, FormDataEntryValue | boolean> = Object.fromEntries(
      fd.entries(),
    );
    body.policy = fd.get("policy") === "on";

    setLoading(true);
    setErrors({});
    setMessage(null);
    try {
      const res = await fetch(`${API_URL}/members`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (res.ok) {
        setReference(data.reference);
        form.reset();
      } else {
        setErrors(data.errors ?? {});
        setMessage(data.message ?? "Something went wrong.");
      }
    } catch {
      setMessage("Could not reach the server. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const err = (n: string) =>
    errors[n] && <span className="mt-1 block text-xs text-red-600">{errors[n][0]}</span>;

  if (reference) {
    return (
      <div className="rounded-2xl bg-white p-6 text-slate-900 shadow-xl">
        <h2 className="text-xl font-bold text-orange-600">Welcome to the club! 🎉</h2>
        <p className="mt-2 text-sm text-slate-700">
          Your membership reference is{" "}
          <span className="font-mono font-bold">{reference}</span>. Keep it safe.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="space-y-3 rounded-2xl bg-white p-6 text-slate-900 shadow-xl"
    >
      <h2 className="text-xl font-bold">Club Member Registration</h2>
      {message && (
        <p className="rounded-lg bg-red-50 p-2 text-xs text-red-700">{message}</p>
      )}
      <div className="grid grid-cols-3 gap-3">
        <label className="col-span-2 block text-sm font-medium">
          Name
          <input name="name" required className={input} />
          {err("name")}
        </label>
        <label className="block text-sm font-medium">
          Age
          <input
            type="number"
            name="age"
            min={5}
            max={100}
            inputMode="numeric"
            required
            className={input}
          />
          {err("age")}
        </label>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <label className="block text-sm font-medium">
          Phone
          <input type="tel" name="phone" required className={input} />
          {err("phone")}
        </label>
        <label className="block text-sm font-medium">
          Blood group
          <select name="blood_group" required defaultValue="" className={input}>
            <option value="" disabled>Select</option>
            {groups.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
          {err("blood_group")}
        </label>
      </div>
      <label className="block text-sm font-medium">
        Address
        <input name="address" required className={input} />
        {err("address")}
      </label>
      <label className="block text-sm font-medium">
        PIN code
        <input name="pin" inputMode="numeric" maxLength={6} required className={input} />
        {err("pin")}
      </label>
      <label className="flex items-start gap-2 text-xs text-slate-700">
        <input type="checkbox" name="policy" className="mt-0.5" />
        <span>I agree to the club&apos;s privacy policy and code of conduct.</span>
      </label>
      {errors.policy && (
        <p className="text-xs text-red-600">Please accept the policy to continue.</p>
      )}
      <button
        disabled={loading}
        className="w-full rounded-lg bg-orange-500 px-4 py-3 font-bold uppercase tracking-wide text-white hover:bg-orange-600 disabled:opacity-60"
      >
        {loading ? "Joining…" : "Join the club"}
      </button>
    </form>
  );
}
