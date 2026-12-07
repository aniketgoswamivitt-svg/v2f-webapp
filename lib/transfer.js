// Balance transfer (BT) and top-up maths, following the eligibility handbook (section 2.6):
// compare the whole remaining cost of the old loan with the new one, fees included,
// and treat a top-up as extra borrowing with its own EMI.
import { emiFor } from "./eligibility";

// Foreclosure charges by EMIs paid, for lenders whose schedule we know: [EMIs paid up to, % charge].
// null means not known for that period: the visitor enters the charge themselves.
export const FORECLOSURE = {
  hdfc: { name: "HDFC Bank", schedule: [[24, 4], [36, 3], [null, 2]] },
  fibe: { name: "Fibe", schedule: [[0, null], [null, 0]] },
  poonawalla: { name: "Poonawalla Fincorp", schedule: [[5, null], [null, 0]] },
  idfc: { name: "IDFC FIRST Bank (debt consolidation route)", schedule: [[null, 0]] }
};

export function foreclosurePct(lenderId, emisPaid) {
  const lender = FORECLOSURE[lenderId];
  if (!lender) return null;
  return lender.schedule.find(([upTo]) => upTo === null || emisPaid <= upTo)[1];
}

// Most lenders take over a loan only after 3 to 6 EMIs have been paid on it.
export function transferReadiness(emisPaid) {
  if (emisPaid === null || emisPaid === undefined || emisPaid === "") return null;
  if (emisPaid < 3) return "Too early for most lenders: they take over a loan only after 3 to 6 EMIs are paid.";
  if (emisPaid < 6) return "Some lenders accept this now; several want 6 EMIs paid first.";
  return null;
}

/**
 * outstanding: principal left on the current loan
 * oldRate, oldMonths: current rate (% a year) and months left
 * newRate, newMonths: proposed rate and tenure
 * foreclosurePct: charge to close the old loan, % of outstanding
 * processingPct: new lender's processing fee, % of the new sanctioned amount
 * topUp: extra amount borrowed on top of the transfer
 */
export function compareTransfer(input) {
  const P = Math.max(0, input.outstanding || 0);
  const topUp = Math.max(0, input.topUp || 0);

  const oldEmi = emiFor(P, input.oldRate, input.oldMonths);
  const oldRemaining = oldEmi * input.oldMonths;

  const foreclosure = (P * (input.foreclosurePct || 0)) / 100;
  const processing = ((P + topUp) * (input.processingPct || 0)) / 100;
  const upfront = foreclosure + processing;

  const newEmi = emiFor(P, input.newRate, input.newMonths);
  const newRemaining = newEmi * input.newMonths + foreclosure + (P * (input.processingPct || 0)) / 100;
  const saving = oldRemaining - newRemaining;
  const monthly = oldEmi - newEmi;

  // Month in which the EMI you save has paid back the switching costs (within the shorter tenure).
  let breakEven = null;
  if (monthly > 0) {
    const month = Math.ceil(upfront / monthly);
    if (month <= Math.min(input.oldMonths, input.newMonths)) breakEven = Math.max(1, month);
  }

  const topUpEmi = emiFor(topUp, input.newRate, input.newMonths);
  const topUpCash = topUp - (topUp * (input.processingPct || 0)) / 100;

  return {
    oldEmi,
    oldRemaining,
    newEmi,
    newRemaining,
    upfront,
    foreclosure,
    processing,
    saving,
    monthly,
    breakEven,
    topUpEmi,
    topUpCash,
    totalNewEmi: newEmi + topUpEmi,
    worthIt: saving > 0
  };
}
