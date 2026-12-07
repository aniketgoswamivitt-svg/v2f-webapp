// Server-only: loads the confidential lender policy (FOIR bands, multipliers, caps...).
// The data never lives in this repository. It comes from, in order:
//   1. LENDER_POLICY_JSON  - the whole JSON as an environment variable (production, e.g. Vercel)
//   2. LENDER_POLICY_FILE  - a path to the JSON file
//   3. private/lender-policy.json - git-ignored local file (development)
// See docs/lender-policy.md. Import this only from API routes and server components.
import { readFile } from "node:fs/promises";
import path from "node:path";

let cached = null;

// Returns the policy, or null when none is configured (only a successful load is cached,
// so adding the file or variable later works without a restart).
export async function loadPolicy() {
  if (cached) return cached;
  try {
    let policy;
    if (process.env.LENDER_POLICY_JSON) {
      policy = JSON.parse(process.env.LENDER_POLICY_JSON);
    } else {
      const file = process.env.LENDER_POLICY_FILE || path.join(process.cwd(), "private", "lender-policy.json");
      policy = JSON.parse(await readFile(file, "utf8"));
    }
    if (!Array.isArray(policy?.lenders)) throw new Error("policy has no lenders list");
    cached = policy;
  } catch (error) {
    console.error("Lender policy not loaded:", error.message);
  }
  return cached;
}
