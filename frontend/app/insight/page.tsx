export const metadata = { title: "Insight | Netaji Club, Hulurisingha" };

const stats = [
  { label: "Active members", value: "1,200+" },
  { label: "Tournaments hosted", value: "45" },
  { label: "Certified coaches", value: "18" },
  { label: "Years of service", value: "25" },
];

const insights = [
  {
    title: "Why badminton is booming",
    text: "Affordable equipment and indoor courts make badminton one of the fastest growing sports among youth.",
  },
  {
    title: "Training for tournaments",
    text: "Footwork drills, match simulation and recovery planning are the pillars of our coaching programme.",
  },
  {
    title: "Community impact",
    text: "Our programmes offer scholarships and free coaching to talented players from underprivileged families.",
  },
];

export default function Insight() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-bold">Insight</h1>
      <p className="mt-2 text-slate-600">The club in numbers and ideas.</p>
      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl bg-orange-50 p-6 text-center">
            <div className="text-3xl font-bold text-orange-600">{s.value}</div>
            <div className="mt-1 text-sm text-slate-600">{s.label}</div>
          </div>
        ))}
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {insights.map((i) => (
          <article key={i.title} className="rounded-xl border border-slate-200 p-6">
            <h2 className="font-semibold">{i.title}</h2>
            <p className="mt-2 text-sm text-slate-600">{i.text}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
