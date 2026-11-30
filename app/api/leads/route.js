import { leadsConfigured, parseLead, saveLead } from "../../../lib/leads";

export const dynamic = "force-dynamic";

const json = (body, status) => Response.json(body, { status });

// POST /api/leads: the callback form. Saves one lead; answers 2xx only when it is stored.
export async function POST(request) {
  if (!leadsConfigured()) return json({ error: "Lead storage is not set up." }, 503);

  let form;
  try {
    form = await request.formData();
  } catch {
    return json({ error: "Send the form fields." }, 400);
  }

  // A hidden field people never see; a bot that fills it gets a quiet success and nothing is stored.
  if (form.get("website")) return json({ ok: true }, 200);

  const { lead, errors } = parseLead(form);
  if (errors) return json({ error: "Some fields need fixing.", fields: errors }, 422);

  try {
    await saveLead({ ...lead, source: "website" });
  } catch (error) {
    console.error("Lead not saved:", error.message);
    return json({ error: "The request could not be saved. Call us instead." }, 502);
  }
  return json({ ok: true }, 201);
}
