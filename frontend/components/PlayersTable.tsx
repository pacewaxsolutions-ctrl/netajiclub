import { formatDate } from "@/lib/api";

export type Player = {
  id: number;
  full_name: string;
  partner_name: string | null;
  category: string;
  district: string;
  state: string | null;
  club_name: string | null;
  status: "pending" | "paid";
  created_at: string;
};

export default function PlayersTable({ players }: { players: Player[] | null }) {
  return (
    <section className="mt-14">
      <h2 className="text-2xl font-bold">Registered Players</h2>
      <p className="mt-1 text-sm text-slate-600">
        {players ? `${players.length} player${players.length === 1 ? "" : "s"} registered` : ""}
      </p>
      {players === null && (
        <p className="mt-4 text-red-600">Could not load the players list.</p>
      )}
      {players && players.length === 0 && (
        <p className="mt-4 text-slate-600">No players registered yet. Be the first!</p>
      )}
      {players && players.length > 0 && (
        <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-900 text-xs uppercase tracking-wide text-white">
              <tr>
                <th className="px-4 py-3">#</th>
                <th className="px-4 py-3">Player</th>
                <th className="px-4 py-3">Partner</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">District</th>
                <th className="px-4 py-3">State</th>
                <th className="px-4 py-3">Club</th>
                <th className="px-4 py-3">Registered</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {players.map((p, i) => (
                <tr key={p.id} className="border-t border-slate-200">
                  <td className="px-4 py-3 text-slate-500">{i + 1}</td>
                  <td className="px-4 py-3 font-medium">{p.full_name}</td>
                  <td className="px-4 py-3">{p.partner_name || "—"}</td>
                  <td className="px-4 py-3">{p.category}</td>
                  <td className="px-4 py-3">{p.district}</td>
                  <td className="px-4 py-3">{p.state || "—"}</td>
                  <td className="px-4 py-3">{p.club_name || "—"}</td>
                  <td className="px-4 py-3 text-slate-500">{formatDate(p.created_at)}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        p.status === "paid"
                          ? "bg-green-100 text-green-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {p.status === "paid" ? "Paid" : "Pending"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
