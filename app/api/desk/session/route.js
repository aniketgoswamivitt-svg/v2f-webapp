import { cookies } from "next/headers";
import { DESK_COOKIE, DESK_MAX_AGE, deskEnabled, passwordMatches, sessionToken } from "../../../../lib/desk";

export const dynamic = "force-dynamic";

// POST /api/desk/session { password }: sign in. DELETE: sign out.
export async function POST(request) {
  if (!deskEnabled()) return Response.json({ error: "The desk is not set up (DSA_DESK_PASSWORD)." }, { status: 503 });
  let body;
  try {
    body = await request.json();
  } catch {
    body = {};
  }
  if (!passwordMatches(body.password)) {
    await new Promise((resolve) => setTimeout(resolve, 600)); // slow down guessing
    return Response.json({ error: "That password is not right." }, { status: 401 });
  }
  const store = await cookies();
  store.set(DESK_COOKIE, sessionToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: DESK_MAX_AGE
  });
  return Response.json({ ok: true });
}

export async function DELETE() {
  const store = await cookies();
  store.delete(DESK_COOKIE);
  return Response.json({ ok: true });
}
