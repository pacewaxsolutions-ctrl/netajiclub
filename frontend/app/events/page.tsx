import Image from "next/image";
import Link from "next/link";
import { apiGet, formatDate, type ClubEvent } from "@/lib/api";

export const metadata = { title: "Events | Netaji Club, Hulurisingha" };

export default async function Events() {
  const events = await apiGet<ClubEvent[]>("/events");

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-bold">Events</h1>
      {events === null && (
        <p className="mt-4 text-red-600">
          Could not load events. Please make sure the backend is running.
        </p>
      )}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {events?.map((e) => (
          <div key={e.id} className="overflow-hidden rounded-xl border border-slate-200 shadow-sm">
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
            <div className="p-6">
            <h2 className="text-xl font-semibold text-orange-600">{e.title}</h2>
            <p className="mt-1 text-sm text-slate-500">
              {formatDate(e.starts_on)} – {formatDate(e.ends_on)} · {e.venue}
            </p>
            <p className="mt-3 text-slate-700">{e.summary}</p>
            <p className="mt-2 text-sm text-slate-500">
              Register by {formatDate(e.registration_deadline)}
            </p>
            <Link
              href={`/events/${e.slug}`}
              className="mt-4 inline-block rounded-lg bg-orange-500 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-600"
            >
              View &amp; Register
            </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
