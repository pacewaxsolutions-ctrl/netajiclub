import Image from "next/image";
import { notFound } from "next/navigation";
import { apiGet, formatDate, type ClubEvent } from "@/lib/api";
import RegistrationForm from "@/components/RegistrationForm";
import ShareButtons from "@/components/ShareButtons";
import PlayersTable, { type Player } from "@/components/PlayersTable";

// Rich previews (poster + title) when the link is shared on Facebook / WhatsApp.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = await apiGet<ClubEvent>(`/events/${slug}`);
  if (!event) return {};
  return {
    title: `${event.title} | Netaji Club, Hulurisingha`,
    description: event.summary,
    openGraph: {
      title: event.title,
      description: event.summary,
      type: "website",
      images: event.image ? [{ url: event.image, width: 1400, height: 1123 }] : [],
    },
  };
}

export default async function EventDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = await apiGet<ClubEvent>(`/events/${slug}`);
  if (!event) notFound();
  const players = await apiGet<Player[]>(`/events/${slug}/registrations`);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-bold">{event.title}</h1>
      <p className="mt-2 text-slate-600">
        {formatDate(event.starts_on)} – {formatDate(event.ends_on)} · {event.venue}
      </p>
      {event.image && (
        <Image
          src={event.image}
          alt={event.title}
          width={1400}
          height={1123}
          priority
          sizes="(min-width: 896px) 896px, 100vw"
          className="mt-6 h-auto w-full rounded-xl shadow-md"
        />
      )}
      <p className="mt-6 whitespace-pre-line text-slate-700">{event.description}</p>

      <ShareButtons title={event.title} />

      <dl className="mt-6 grid grid-cols-2 gap-4 rounded-xl bg-orange-50 p-6 text-sm sm:grid-cols-3">
        <div>
          <dt className="text-slate-500">Entry fee</dt>
          <dd className="font-semibold">₹{event.entry_fee}</dd>
        </div>
        <div>
          <dt className="text-slate-500">Deadline</dt>
          <dd className="font-semibold">{formatDate(event.registration_deadline)}</dd>
        </div>
        <div>
          <dt className="text-slate-500">Registered</dt>
          <dd className="font-semibold">
            {event.registrations_count}
            {event.max_participants ? ` / ${event.max_participants}` : ""}
          </dd>
        </div>
      </dl>

      <h2 id="register" className="mt-12 scroll-mt-20 text-2xl font-bold">
        Player Admission Form
      </h2>
      {event.registration_open ? (
        <RegistrationForm slug={event.slug} categories={event.categories} />
      ) : (
        <p className="mt-4 rounded-lg bg-amber-50 p-4 text-amber-800">
          Registration for this event is closed.
        </p>
      )}

      <PlayersTable players={players} />
    </div>
  );
}
