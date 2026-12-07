// Prints the private lender policy as one line of JSON, ready to paste into the
// LENDER_POLICY_JSON environment variable (e.g. Vercel > Settings > Environment Variables).
// Usage: node scripts/policy-to-env.mjs [path]   (default: private/lender-policy.json)
import { readFileSync } from "node:fs";

const file = process.argv[2] ?? "private/lender-policy.json";
const policy = JSON.parse(readFileSync(file, "utf8"));
if (!Array.isArray(policy.lenders)) throw new Error("This file has no lenders list.");
process.stdout.write(JSON.stringify(policy));
process.stderr.write(`\n${policy.lenders.length} lenders, ${JSON.stringify(policy).length} characters\n`);
