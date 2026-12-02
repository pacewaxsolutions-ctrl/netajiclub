import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_COOKIE, SERVER_API, type AdminRegistration } from "@/lib/adminApi";
import AdminTable from "@/components/AdminTable";

export default async function AdminPage() {
  const token = (await cookies()).get(ADMIN_COOKIE)?.value;
  if (!token) redirect("/admin/login");

  const res = await fetch(`${SERVER_API}/admin/registrations`, {
    headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
    cache: "no-store",
  }).catch(() => null);

  if (res?.status === 401) redirect("/admin/login");

  const rows: AdminRegistration[] | null = res?.ok ? await res.json() : null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-extrabold uppercase">Admin — Registrations</h1>
      <p className="mt-2 text-sm text-slate-600">
        Payments are collected by UPI or in hand. Mark a player as Paid once you
        have received it.
      </p>
      {rows === null ? (
        <p className="mt-6 text-red-600">Could not load registrations.</p>
      ) : (
        <AdminTable initial={rows} />
      )}
    </div>
  );
}
