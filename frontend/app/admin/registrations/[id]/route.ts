import { cookies } from "next/headers";
import { ADMIN_COOKIE, SERVER_API } from "@/lib/adminApi";

// Proxies a status change to the API using the admin's httpOnly cookie.
export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const token = (await cookies()).get(ADMIN_COOKIE)?.value;
  if (!token) return Response.json({ message: "Not logged in." }, { status: 401 });

  const { id } = await params;
  if (!/^\d+$/.test(id)) return Response.json({ message: "Bad id." }, { status: 400 });

  const body = await request.json().catch(() => ({}));
  const res = await fetch(`${SERVER_API}/admin/registrations/${id}`, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({ status: body.status }),
    cache: "no-store",
  }).catch(() => null);

  if (!res) return Response.json({ message: "Could not reach the server." }, { status: 502 });
  return Response.json(await res.json().catch(() => ({})), { status: res.status });
}
