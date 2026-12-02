// Server-side only helpers for the admin area.
export const SERVER_API =
  process.env.INTERNAL_API_URL ??
  process.env.NEXT_PUBLIC_API_URL ??
  "http://localhost:8000/api";

export const ADMIN_COOKIE = "admin_token";

export type AdminRegistration = {
  id: number;
  reference: string;
  full_name: string;
  partner_name: string | null;
  phone: string;
  email: string;
  category: string;
  district: string;
  state: string | null;
  club_name: string | null;
  status: "pending" | "paid";
  created_at: string;
  event: { id: number; title: string } | null;
};
