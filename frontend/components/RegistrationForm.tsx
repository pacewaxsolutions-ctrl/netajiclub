"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { API_URL } from "@/lib/api";

type Errors = Record<string, string[]>;

const STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa",
  "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala",
  "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland",
  "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
  "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Andaman and Nicobar Islands", "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Jammu and Kashmir",
  "Ladakh", "Lakshadweep", "Puducherry",
];

const input =
  "mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500";

function Field({
  label,
  name,
  errors,
  required,
  children,
}: {
  label: string;
  name: string;
  errors: Errors;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block text-sm font-medium text-slate-700">
      {label}
      {required && <span className="text-red-600"> *</span>}
      {children}
      {errors[name] && (
        <span className="mt-1 block text-xs font-normal text-red-600">
          {errors[name][0]}
        </span>
      )}
    </label>
  );
}

export default function RegistrationForm({
  slug,
  categories,
}: {
  slug: string;
  categories: string[];
}) {
  const router = useRouter();
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const body: Record<string, FormDataEntryValue | boolean> =
      Object.fromEntries(fd.entries());
    body.declaration = fd.get("declaration") === "on";

    setLoading(true);
    setErrors({});
    setMessage(null);
    try {
      const res = await fetch(`${API_URL}/events/${slug}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (res.ok) {
        setReference(data.reference);
        form.reset();
        router.refresh(); // reload the players table below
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

  if (reference) {
    return (
      <div className="mt-4 rounded-xl bg-orange-50 p-6">
        <h3 className="text-lg font-semibold text-orange-700">
          Registration received!
        </h3>
        <p className="mt-2 text-slate-700">
          Your reference number is{" "}
          <span className="font-mono font-bold">{reference}</span>. Please keep it
          for payment of the entry fee and reporting at the venue.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-4 space-y-8" noValidate>
      {message && (
        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{message}</p>
      )}

      <fieldset className="grid gap-4 sm:grid-cols-2">
        <legend className="mb-2 font-semibold text-orange-600">Player details</legend>
        <Field label="Full name" name="full_name" errors={errors} required>
          <input name="full_name" required className={input} />
        </Field>
        <Field label="Father's / Guardian's name" name="father_name" errors={errors} required>
          <input name="father_name" required className={input} />
        </Field>
        <Field label="Date of birth" name="date_of_birth" errors={errors} required>
          <input type="date" name="date_of_birth" required className={input} />
        </Field>
        <Field label="Gender" name="gender" errors={errors} required>
          <select name="gender" required defaultValue="" className={input}>
            <option value="" disabled>Select</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </Field>
        <Field label="Email" name="email" errors={errors} required>
          <input type="email" name="email" required className={input} />
        </Field>
        <Field label="Phone" name="phone" errors={errors} required>
          <input type="tel" name="phone" required className={input} />
        </Field>
        <div className="sm:col-span-2">
          <Field label="Address" name="address" errors={errors} required>
            <input name="address" required className={input} />
          </Field>
        </div>
        <Field label="District" name="district" errors={errors} required>
          <input name="district" required className={input} />
        </Field>
        <Field label="State" name="state" errors={errors} required>
          <select name="state" required defaultValue="" className={input}>
            <option value="" disabled>Select state</option>
            {STATES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </Field>
      </fieldset>

      <fieldset className="grid gap-4 sm:grid-cols-2">
        <legend className="mb-2 font-semibold text-orange-600">Playing details</legend>
        <Field label="Category" name="category" errors={errors} required>
          <select
            name="category"
            required
            defaultValue={categories.includes("Men Doubles") ? "Men Doubles" : ""}
            className={input}
          >
            <option value="" disabled>Select category</option>
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </Field>
        <Field label="Experience level" name="experience_level" errors={errors} required>
          <select name="experience_level" required defaultValue="" className={input}>
            <option value="" disabled>Select</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
            <option value="professional">Professional</option>
          </select>
        </Field>
        <Field label="Club / Academy" name="club_name" errors={errors}>
          <input name="club_name" className={input} />
        </Field>
        <Field label="Coach name" name="coach_name" errors={errors}>
          <input name="coach_name" className={input} />
        </Field>
        <Field label="Doubles partner (if any)" name="partner_name" errors={errors}>
          <input name="partner_name" className={input} />
        </Field>
      </fieldset>

      <fieldset className="grid gap-4 sm:grid-cols-2">
        <legend className="mb-2 font-semibold text-orange-600">Emergency &amp; medical</legend>
        <Field label="Emergency contact name" name="emergency_contact_name" errors={errors} required>
          <input name="emergency_contact_name" required className={input} />
        </Field>
        <Field label="Emergency contact phone" name="emergency_contact_phone" errors={errors} required>
          <input type="tel" name="emergency_contact_phone" required className={input} />
        </Field>
        <div className="sm:col-span-2">
          <Field label="Medical conditions / notes" name="medical_notes" errors={errors}>
            <textarea name="medical_notes" rows={3} className={input} />
          </Field>
        </div>
      </fieldset>

      <div>
        <label className="flex items-start gap-2 text-sm text-slate-700">
          <input type="checkbox" name="declaration" className="mt-1" />
          <span>
            I declare that the information provided is correct and I participate at
            my own risk, abiding by the tournament rules.
          </span>
        </label>
        {errors.declaration && (
          <p className="mt-1 text-xs text-red-600">Please accept the declaration.</p>
        )}
      </div>

      <button
        disabled={loading}
        className="rounded-lg bg-orange-500 px-6 py-3 font-semibold text-white hover:bg-orange-600 disabled:opacity-60"
      >
        {loading ? "Submitting…" : "Submit registration"}
      </button>
    </form>
  );
}
