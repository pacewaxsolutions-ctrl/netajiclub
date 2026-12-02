import Image from "next/image";
import Link from "next/link";
import { apiGet, formatDate, type ClubEvent, type NewsItem } from "@/lib/api";
import MemberForm from "@/components/MemberForm";

export default async function Home() {
  const events = (await apiGet<ClubEvent[]>("/events")) ?? [];
  const news = ((await apiGet<NewsItem[]>("/news")) ?? []).slice(0, 3);

  return (
    <>
      <section
        className="relative bg-slate-900 bg-cover bg-center py-16 text-white"
        style={{ backgroundImage: "url(/hero.jpg)" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-900/25 to-slate-900/60" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-2">
          <div>
            <p className="inline-block rounded-full bg-orange-500 px-3 py-1 text-xs font-bold uppercase tracking-widest">
              Youth • Sports • Community
            </p>
            <h1 className="mt-4 text-4xl font-extrabold uppercase leading-tight sm:text-6xl">
              Netaji <span className="text-orange-400">Club</span>
              <span className="block text-2xl text-slate-200 sm:text-4xl">Hulurisingha</span>
            </h1>
            <p className="mt-4 max-w-lg text-lg text-slate-200">
              Where young talent plays, learns and leads. Join our growing family
              of athletes, volunteers and changemakers.
            </p>
          </div>
          <MemberForm />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-2xl font-extrabold uppercase">Upcoming Events</h2>
        {events.length === 0 && (
          <p className="mt-4 text-slate-600">No events available right now.</p>
        )}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {events.map((e) => (
            <div
              key={e.id}
              className="flex flex-col overflow-hidden rounded-xl border-t-4 border-orange-500 bg-white shadow-md"
            >
              {e.image && (
                <Link href={`/events/${e.slug}`}>
                  <Image
                    src={e.image}
                    alt={e.title}
                    width={1400}
                    height={1123}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="h-auto w-full"
                  />
                </Link>
              )}
              <div className="flex flex-1 flex-col p-6">
              <h3 className="text-xl font-bold">{e.title}</h3>
              <p className="mt-1 text-sm text-slate-500">
                {formatDate(e.starts_on)} – {formatDate(e.ends_on)} · {e.venue}
              </p>
              <p className="mt-3 flex-1 text-slate-700">{e.summary}</p>
              <p className="mt-3 text-sm text-slate-500">
                Entry ₹{e.entry_fee} · Register by {formatDate(e.registration_deadline)}
              </p>
              <Link
                href={`/events/${e.slug}#register`}
                className="mt-4 inline-block self-start rounded-lg bg-orange-500 px-5 py-2 text-sm font-bold uppercase tracking-wide text-white hover:bg-orange-600"
              >
                Register now
              </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-8">
        <h2 className="text-2xl font-extrabold uppercase">Latest News</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {news.map((n) => (
            <Link
              key={n.id}
              href={`/news/${n.slug}`}
              className="rounded-xl border border-slate-200 p-5 hover:border-orange-500 hover:shadow-md"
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
