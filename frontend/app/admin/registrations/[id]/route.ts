import { cookies } from "next/headers";
import { ADMIN_COOKIE, SERVER_API } from "@/lib/adminApi";

type Context = { params: Promise<{ id: string }> };

// Proxies an admin action to the API using the admin's httpOnly cookie.
async function forward(method: "PATCH" | "DELETE", { params }: Context, body?: unknown) {
  const token = (await cookies()).get(ADMIN_COOKIE)?.value;
  if (!token) return Response.json({ message: "Not logged in." }, { status: 401 });

  const { id } = await params;
  if (!/^\d+$/.test(id)) return Response.json({ message: "Bad id." }, { status: 400 });

  const res = await fetch(`${SERVER_API}/admin/registrations/${id}`, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: body === undefined ? undefined : JSON.stringify(body),
    cache: "no-store",
  }).catch(() => null);

  if (!res) return Response.json({ message: "Could not reach the server." }, { status: 502 });
  return Response.json(await res.json().catch(() => ({})), { status: res.status });
}

export async function PATCH(request: Request, context: Context) {
  const body = await request.json().catch(() => ({}));
  return forward("PATCH", context, { status: body.status });
}

export async function DELETE(_request: Request, context: Context) {
  return forward("DELETE", context);
}
