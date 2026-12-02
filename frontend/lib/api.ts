// Server: talk to Laravel directly (internal URL if set).
// Browser: NEXT_PUBLIC_API_URL if set, otherwise same-origin "/api" (proxied).
export const API_URL =
  typeof window === "undefined"
    ? (process.env.INTERNAL_API_URL ??
      process.env.NEXT_PUBLIC_API_URL ??
      "http://localhost:8000/api")
    : (process.env.NEXT_PUBLIC_API_URL ?? "/api");

export type ClubEvent = {
  id: number;
  title: string;
  slug: string;
  summary: string;
  description: string | null;
  image: string | null;
  venue: string;
  starts_on: string;
  ends_on: string;
  registration_deadline: string;
  max_participants: number | null;
  entry_fee: number;
  categories: string[];
  registrations_count?: number;
  registration_open?: boolean;
};

export type NewsItem = {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  body?: string;
  published_at: string;
};

export async function apiGet<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${API_URL}${path}`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export function formatDate(d: string) {
  return new Date(d).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
