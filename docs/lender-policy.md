# Lender policy data (Lender match and DSA desk)

Lender match (`/lender-match`) and the staff DSA desk (`/desk`) size a personal loan for each
lender using that lender's own rules: EMI share (FOIR) by salary band, salary multiplier, category
caps, minimum salary, CIBIL, enquiry and bounce limits.

**These rules come from confidential lender material. They must never be committed to this
repository, which is public.** The code here only contains the calculation (`lib/lenderMatch.js`);
the numbers are loaded on the server from one of:

1. `LENDER_POLICY_JSON`: the whole JSON in an environment variable (use this in production).
2. `LENDER_POLICY_FILE`: a path to the JSON file.
3. `private/lender-policy.json`: the local default. `private/` is git-ignored.

Until one of these is set, Lender match says it is not set up and the desk shows nothing.

## Going live on Vercel

1. Keep the master copy of `lender-policy.json` somewhere private (not in this repo).
2. Run `node scripts/policy-to-env.mjs path/to/lender-policy.json` and copy the output.
3. In Vercel, Project Settings > Environment Variables, add `LENDER_POLICY_JSON` with that value.
4. Add `DSA_DESK_PASSWORD` (at least 8 characters) and share it only with the V2F team.
5. Redeploy.

## What each part sees

- **Customers** (`/api/lender-match`): lender name, "good fit / possible / unlikely", an amount rounded
  down to ₹50,000, the tenure, and a plain reason such as "Credit score is below this lender's
  minimum". No thresholds, bands or multipliers.
- **Staff** (`/desk`, password): every check with its threshold, FOIR used, EMI, what limited the
  amount, lender notes, documents and balance-transfer limits. Includes "Copy summary" for calls.

## File format

```json
{
  "defaults": { "rate": 14, "cardPct": 0.05, "goldPerLakh": 1000, "foir": [0.5, 0.7], "age": [21, 60], "tenure": 60 },
  "lenders": [
    {
      "id": "example", "name": "Example Bank", "type": "Bank",
      "apiCode": "EXAMPLE",              // bank code in the employer data, to read the employer's category
      "age": [21, 60],                   // minimum age, maximum age at loan maturity
      "minAmount": 100000, "maxAmount": 2500000,
      "capByCategory": { "C": 1500000 }, // categories: SA, A, B, C, D, G (government), U (unlisted)
      "minSalary": { "default": 25000, "byCategory": {}, "byTier": { "T1": 30000 } },
      "cibilMin": 700,
      "foir": [0.5, 0.75],               // low and high end, spread across salary bands; or "foirBands"
      "multiplier": { "bands": [[75000, 21], [null, 25]] },
      "tenure": { "default": 60, "byCategory": { "A": 72 } },
      "rate": 13,                        // assumed rate used to turn EMI room into a loan amount
      "assumed": ["cibil"],              // rules not in the source; the lender then shows as "possible"
      "notes": [], "documents": [], "bt": { "maxCount": 3, "minEmis": 3 }
    }
  ]
}
```

Values marked in `assumed` were not stated in the source guide. Confirm them with each lender and
remove them from `assumed` once confirmed; the lender can then show as "good fit".
