import { parseLead } from "../../../lib/leads";

export const dynamic = "force-dynamic";

const json = (body, status) => Response.json(body, { status });

// POST /api/leads: every lead form on the site posts here. The lead is forwarded as JSON to
// the URL in LEADS_WEBHOOK_URL (a Google Sheet, Zapier, Make...; see docs/leads-setup.md).
// It answers 2xx only once the webhook has accepted the lead, so the form never tells a
// visitor their request was received when it was not.
export async function POST(request) {
  const webhook = process.env.LEADS_WEBHOOK_URL;
  if (!webhook) return json({ error: "Lead delivery is not set up." }, 503);

  let form;
  try {
    form = await request.formData();
  } catch {
    return json({ error: "Send the form fields." }, 400);
  }

  // A hidden field people never see: a bot that fills it gets a quiet success and nothing is sent.
  if (form.get("website")) return json({ ok: true }, 200);

  const { lead, errors } = parseLead(form);
  if (errors) return json({ error: "Some fields need fixing.", fields: errors }, 422);

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ submittedAt: new Date().toISOString(), ...lead }),
      cache: "no-store",
      signal: AbortSignal.timeout(10000)
    });
    if (!res.ok) throw new Error(`webhook answered ${res.status}`);
  } catch (error) {
    console.error("Lead not delivered:", error.message);
    return json({ error: "The request could not be sent." }, 502);
  }

  return json({ ok: true }, 201);
}
