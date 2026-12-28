"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { AdminRegistration } from "@/lib/adminApi";
import { formatDate } from "@/lib/api";

export default function AdminTable({ initial }: { initial: AdminRegistration[] }) {
  const router = useRouter();
  const [rows, setRows] = useState(initial);
  const [query, setQuery] = useState("");
  const [busy, setBusy] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  // Row waiting for a second click before it is deleted.
  const [confirming, setConfirming] = useState<number | null>(null);

  const paid = rows.filter((r) => r.status === "paid").length;
  const q = query.trim().toLowerCase();
  const shown = q
    ? rows.filter((r) =>
        [r.full_name, r.partner_name, r.phone, r.email, r.reference]
          .filter(Boolean)
          .some((v) => String(v).toLowerCase().includes(q)),
      )
    : rows;

  async function setStatus(id: number, status: "pending" | "paid") {
    setBusy(id);
    setError(null);
    try {
      const res = await fetch(`/admin/registrations/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }
      if (!res.ok) throw new Error();
      setRows((rs) => rs.map((r) => (r.id === id ? { ...r, status } : r)));
    } catch {
      setError("Could not update the status. Please try again.");
    } finally {
      setBusy(null);
    }
  }

  async function remove(id: number) {
    setBusy(id);
    setError(null);
    try {
      const res = await fetch(`/admin/registrations/${id}`, { method: "DELETE" });
      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }
      if (!res.ok) throw new Error();
      setRows((rs) => rs.filter((r) => r.id !== id));
    } catch {
      setError("Could not delete the registration. Please try again.");
    } finally {
      setBusy(null);
      setConfirming(null);
    }
  }

  async function logout() {
    await fetch("/admin/session", { method: "DELETE" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-semibold">
          {rows.length} registered · <span className="text-green-700">{paid} paid</span> ·{" "}
          <span className="text-amber-700">{rows.length - paid} pending</span>
        </p>
        <div className="flex gap-3">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, phone, email…"
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <button
            onClick={logout}
            className="rounded-lg bg-slate-800 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700"
          >
            Log out
          </button>
        </div>
      </div>
      {error && <p className="mt-3 rounded-lg bg-red-50 p-2 text-sm text-red-700">{error}</p>}

      <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-900 text-xs uppercase tracking-wide text-white">
            <tr>
              <th className="px-4 py-3">Ref</th>
              <th className="px-4 py-3">Player</th>
              <th className="px-4 py-3">Partner</th>
              <th className="px-4 py-3">Mobile</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Registered</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Delete</th>
            </tr>
          </thead>
          <tbody>
            {shown.map((r) => (
              <tr key={r.id} className="border-t border-slate-200">
                <td className="px-4 py-3 font-mono text-xs">{r.reference}</td>
                <td className="px-4 py-3 font-medium">{r.full_name}</td>
                <td className="px-4 py-3">{r.partner_name || "—"}</td>
                <td className="px-4 py-3">{r.phone}</td>
                <td className="px-4 py-3">{r.email}</td>
                <td className="px-4 py-3 text-slate-500">{formatDate(r.created_at)}</td>
                <td className="px-4 py-3">
                  <button
                    disabled={busy === r.id}
                    onClick={() => setStatus(r.id, r.status === "paid" ? "pending" : "paid")}
                    className={`rounded-full px-3 py-1 text-xs font-bold disabled:opacity-60 ${
                      r.status === "paid"
                        ? "bg-green-100 text-green-800 hover:bg-green-200"
                        : "bg-amber-100 text-amber-800 hover:bg-amber-200"
                    }`}
                    title={r.status === "paid" ? "Click to mark as pending" : "Click to mark as paid"}
                  >
                    {r.status === "paid" ? "Paid ✓" : "Pending — mark paid"}
                  </button>
                </td>
                <td className="whitespace-nowrap px-4 py-3">
                  {confirming === r.id ? (
                    <>
                      <button
                        disabled={busy === r.id}
                        onClick={() => remove(r.id)}
                        className="rounded-lg bg-red-600 px-3 py-1 text-xs font-bold text-white hover:bg-red-700 disabled:opacity-60"
                      >
                        Confirm delete
                      </button>
                      <button
                        onClick={() => setConfirming(null)}
                        className="ml-2 text-xs font-semibold text-slate-600 hover:underline"
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={() => setConfirming(r.id)}
                      className="rounded-lg border border-red-200 px-3 py-1 text-xs font-bold text-red-700 hover:bg-red-50"
                    >
                      Delete
                    </button>
                  )}
                </td>
              </tr>
            ))}
            {shown.length === 0 && (
              <tr>
                <td colSpan={8} className="px-4 py-6 text-center text-slate-500">
                  No registrations found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
