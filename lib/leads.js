// Callback leads: validation and storage. Storage is a Supabase table reached over its REST API,
// so the site needs no extra package; the two keys live in .env.local (see .env.example).

export const TIMES = [
  "9 to 11 in the morning",
  "11 to 1 in the afternoon",
  "2 to 4 in the afternoon",
  "4 to 6 in the evening"
];

export function leadsConfigured() {
  return Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

const text = (value, max) => String(value ?? "").trim().slice(0, max);
const amount = (value) => Number(String(value ?? "").replace(/[^\d]/g, "")) || 0;

// Returns { lead } when every field is usable, else { errors } naming each field that is not.
export function parseLead(form) {
  const lead = {
    name: text(form.get("name"), 80),
    mobile: text(form.get("mobile"), 20).replace(/[\s-]/g, "").replace(/^(\+?91|0)(?=\d{10}$)/, ""),
    city: text(form.get("city"), 60),
    salary: amount(form.get("salary")),
    amount: amount(form.get("amount")),
    call_time: text(form.get("time"), 40),
    consent: form.get("consent") === "yes"
  };

  const errors = {};
  if (lead.name.length < 2) errors.name = "Write your full name.";
  if (!/^[6-9]\d{9}$/.test(lead.mobile)) errors.mobile = "Write a 10-digit mobile number.";
  if (lead.city.length < 2) errors.city = "Write the city you live in.";
  if (lead.salary < 1000 || lead.salary > 100000000) errors.salary = "Write your monthly salary as a number.";
  if (lead.amount < 1000 || lead.amount > 1000000000) errors.amount = "Write the loan amount as a number.";
  if (!TIMES.includes(lead.call_time)) errors.time = "Choose a time for the call.";
  if (!lead.consent) errors.consent = "Tick the box so V2F may call you.";

  return Object.keys(errors).length ? { errors } : { lead };
}

export async function saveLead(lead) {
  const url = `${process.env.SUPABASE_URL.replace(/\/$/, "")}/rest/v1/leads`;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal"
    },
    body: JSON.stringify(lead),
    cache: "no-store"
  });
  if (!res.ok) throw new Error(`Supabase answered ${res.status}`);
}
