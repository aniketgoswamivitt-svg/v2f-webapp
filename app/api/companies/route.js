import { COMPANY_API_URL } from "../../../lib/employer";

const json = (body, status, cache) =>
  Response.json(body, {
    status,
    headers: cache ? { "Cache-Control": "public, max-age=300, s-maxage=3600" } : {}
  });

// GET /api/companies?q=infosys: employer names for the company search box.
export async function GET(request) {
  const q = new URL(request.url).searchParams.get("q")?.trim().slice(0, 60) ?? "";
  if (q.length < 2) return json({ companies: [] }, 200);

  try {
    const res = await fetch(`${COMPANY_API_URL}/company/autocomplete?q=${encodeURIComponent(q)}`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000)
    });
    if (!res.ok) throw new Error(`company search answered ${res.status}`);
    const body = await res.json();
    const companies = (body.data ?? []).slice(0, 8).map((item) => ({
      id: item.id,
      name: item.name.replace(/\s+/g, " ").trim(),
      city: item.city ?? null
    }));
    return json({ companies }, 200, true);
  } catch (error) {
    console.error("Company search failed:", error.message);
    return json({ error: "Company search is unavailable right now." }, 502);
  }
}
