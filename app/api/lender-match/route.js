import { publicView } from "../../../lib/lenderMatch";
import { runMatch } from "../../../lib/matchRequest";

export const dynamic = "force-dynamic";

// POST /api/lender-match: the customer's likely lenders, with rough amounts only.
// Lender rules stay on the server; nothing here reveals a threshold or a grid.
export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Send the form as JSON." }, { status: 400 });
  }
  const outcome = await runMatch(body);
  if (outcome.error) return Response.json({ error: outcome.error }, { status: outcome.status });
  return Response.json({ employer: outcome.employer, lenders: publicView(outcome.results) });
}
