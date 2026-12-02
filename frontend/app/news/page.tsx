import Link from "next/link";
import { apiGet, formatDate, type NewsItem } from "@/lib/api";

export const metadata = { title: "News | Netaji Club, Hulurisingha" };

export default async function News() {
  const news = await apiGet<NewsItem[]>("/news");

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-bold">News</h1>
      {news === null && (
        <p className="mt-4 text-red-600">Could not load news.</p>
      )}
      <div className="mt-8 space-y-6">
        {news?.map((n) => (
          <Link
            key={n.id}
            href={`/news/${n.slug}`}
            className="block rounded-xl border border-slate-200 p-6 hover:shadow-md"
          >
            <p className="text-xs text-slate-500">{formatDate(n.published_at)}</p>
            <h2 className="mt-1 text-xl font-semibold">{n.title}</h2>
            <p className="mt-2 text-slate-600">{n.excerpt}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
