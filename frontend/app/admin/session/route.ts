import { cookies } from "next/headers";
import { ADMIN_COOKIE, SERVER_API } from "@/lib/adminApi";

// POST = log in (stores the API token in an httpOnly cookie), DELETE = log out.
export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));

  const res = await fetch(`${SERVER_API}/admin/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ email: body.email, password: body.password }),
    cache: "no-store",
  }).catch(() => null);

  if (!res) {
    return Response.json({ message: "Could not reach the server." }, { status: 502 });
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message =
      res.status === 429
        ? "Too many attempts. Please wait a minute."
        : (data.message ?? "Login failed.");
    return Response.json({ message }, { status: res.status === 429 ? 429 : 401 });
  }

  (await cookies()).set(ADMIN_COOKIE, data.token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
  return Response.json({ ok: true });
}

export async function DELETE() {
  const jar = await cookies();
  const token = jar.get(ADMIN_COOKIE)?.value;
  if (token) {
    await fetch(`${SERVER_API}/admin/logout`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
    }).catch(() => null);
  }
  jar.delete(ADMIN_COOKIE);
  return Response.json({ ok: true });
}
