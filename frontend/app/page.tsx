import Link from "next/link";
import { apiGet, formatDate, type ClubEvent, type NewsItem } from "@/lib/api";

export default async function Home() {
  const events = (await apiGet<ClubEvent[]>("/events")) ?? [];
  const news = ((await apiGet<NewsItem[]>("/news")) ?? []).slice(0, 3);
  const featured = events[0];

  return (
    <>
      <section className="bg-gradient-to-br from-emerald-700 to-emerald-900 py-20 text-white">
        <div className="mx-auto max-w-6xl px-4">
          <h1 className="text-4xl font-bold sm:text-5xl">Welcome to Netaji Club</h1>
          <p className="mt-4 max-w-2xl text-lg text-emerald-50">
            A home for sport, fitness and community. Train with us, compete with
            the best, and be part of our story.
          </p>
          {featured && (
            <Link
              href={`/events/${featured.slug}`}
              className="mt-8 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-emerald-800 hover:bg-emerald-50"
            >
              Register: {featured.title}
            </Link>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-2xl font-bold">Upcoming Events</h2>
        {events.length === 0 && (
          <p className="mt-4 text-slate-600">No events available right now.</p>
        )}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {events.map((e) => (
            <Link
              key={e.id}
              href={`/events/${e.slug}`}
              className="rounded-xl border border-slate-200 p-6 shadow-sm transition hover:shadow-md"
            >
              <h3 className="text-xl font-semibold text-emerald-700">{e.title}</h3>
              <p className="mt-1 text-sm text-slate-500">
                {formatDate(e.starts_on)} – {formatDate(e.ends_on)} · {e.venue}
              </p>
              <p className="mt-3 text-slate-700">{e.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-8">
        <h2 className="text-2xl font-bold">Latest News</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {news.map((n) => (
            <Link
              key={n.id}
              href={`/news/${n.slug}`}
              className="rounded-xl border border-slate-200 p-5 hover:shadow-md"
            >
              <p className="text-xs text-slate-500">{formatDate(n.published_at)}</p>
              <h3 className="mt-1 font-semibold">{n.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{n.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
