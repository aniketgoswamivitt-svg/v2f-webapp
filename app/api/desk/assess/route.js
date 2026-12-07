import { cookies } from "next/headers";
import { DESK_COOKIE, isSignedIn } from "../../../../lib/desk";
import { runMatch } from "../../../../lib/matchRequest";

export const dynamic = "force-dynamic";

// POST /api/desk/assess: full per-lender reasoning for V2F staff. Requires the desk cookie.
export async function POST(request) {
  const store = await cookies();
  if (!isSignedIn(store.get(DESK_COOKIE)?.value)) {
    return Response.json({ error: "Sign in to the desk first." }, { status: 401 });
  }
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Send the form as JSON." }, { status: 400 });
  }
  const outcome = await runMatch(body);
  if (outcome.error) return Response.json({ error: outcome.error }, { status: outcome.status });
  return Response.json(outcome, { headers: { "Cache-Control": "no-store" } });
}
