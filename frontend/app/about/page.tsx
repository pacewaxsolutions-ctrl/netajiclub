export const metadata = { title: "About | Netaji Club, Hulurisingha" };

export default function About() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-bold">About Netaji Club, Hulurisingha</h1>
      <p className="mt-4 text-slate-700">
        Netaji Club, Hulurisingha is a young, energetic community club dedicated to nurturing talent,
        promoting fitness and bringing people together through sport. From
        grassroots coaching to state-level tournaments, we create opportunities
        for players of every age and ability.
      </p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-orange-600">Our Mission</h2>
          <p className="mt-2 text-slate-700">
            To make quality sports training and competition accessible to all.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-orange-600">Our Vision</h2>
          <p className="mt-2 text-slate-700">
            A healthier, more active community producing champions on and off
            the court.
          </p>
        </div>
      </div>
    </div>
  );
}
