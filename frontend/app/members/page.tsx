import { apiGet, formatDate } from "@/lib/api";

export const metadata = { title: "Members | Netaji Club, Hulurisingha" };

type Member = { id: number; name: string; phone: string; created_at: string };

export default async function Members() {
  const members = await apiGet<Member[]>("/members");

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-extrabold uppercase">Our Members</h1>
      <p className="mt-2 text-slate-600">
        {members ? `${members.length} registered member${members.length === 1 ? "" : "s"}` : ""}
      </p>
      {members === null && (
        <p className="mt-4 text-red-600">Could not load members.</p>
      )}
      {members && members.length === 0 && (
        <p className="mt-6 text-slate-600">No members registered yet.</p>
      )}
      {members && members.length > 0 && (
        <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-900 text-xs uppercase tracking-wide text-white">
              <tr>
                <th className="px-4 py-3">#</th>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Mobile</th>
                <th className="px-4 py-3">Joined</th>
              </tr>
            </thead>
            <tbody>
              {members.map((m, i) => (
                <tr key={m.id} className="border-t border-slate-200">
                  <td className="px-4 py-3 text-slate-500">{i + 1}</td>
                  <td className="px-4 py-3 font-medium">{m.name}</td>
                  <td className="px-4 py-3">{m.phone}</td>
                  <td className="px-4 py-3 text-slate-500">{formatDate(m.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
