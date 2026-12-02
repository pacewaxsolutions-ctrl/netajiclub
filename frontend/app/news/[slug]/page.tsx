import { notFound } from "next/navigation";
import { apiGet, formatDate, type NewsItem } from "@/lib/api";

export default async function NewsDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = await apiGet<NewsItem>(`/news/${slug}`);
  if (!item) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <p className="text-sm text-slate-500">{formatDate(item.published_at)}</p>
      <h1 className="mt-1 text-3xl font-bold">{item.title}</h1>
      <p className="mt-6 whitespace-pre-line text-slate-700">{item.body}</p>
    </article>
  );
}
