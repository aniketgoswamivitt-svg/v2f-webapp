import { COMPANY_API_URL, sortLenders, toLender } from "../../../../../lib/employer";

const ID = /^[0-9a-f-]{36}$/i;

// GET /api/companies/<id>/lenders?name=TCS: how each lender categorises this employer.
// The data source searches by name, so the name finds the page and the id picks the company.
export async function GET(request, { params }) {
  const { id } = await params;
  const name = new URL(request.url).searchParams.get("name")?.trim().slice(0, 120) ?? "";
  if (!ID.test(id) || name.length < 2) {
    return Response.json({ error: "Choose a company from the list." }, { status: 400 });
  }

  try {
    const url = `${COMPANY_API_URL}/company/search?q=${encodeURIComponent(name)}&companyId=${id}`;
    const res = await fetch(url, {
      headers: { Accept: "application/json" },
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(10000)
    });
    if (!res.ok) throw new Error(`lender search answered ${res.status}`);
    const body = await res.json();
    const company = (body.data ?? []).find((item) => item.companyId === id);
    if (!company) return Response.json({ error: "We could not find that company." }, { status: 404 });

    const lenders = sortLenders((company.banks ?? []).filter((bank) => bank.status === "APPROVED").map(toLender));
    return Response.json(
      {
        company: { id, name: company.companyName.replace(/\s+/g, " ").trim() },
        lenders,
        listedCount: lenders.filter((lender) => lender.tier !== "unlisted" && lender.tier !== "blocked").length
      },
      { headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400" } }
    );
  } catch (error) {
    console.error("Lender lookup failed:", error.message);
    return Response.json({ error: "Lender categories are unavailable right now." }, { status: 502 });
  }
}
