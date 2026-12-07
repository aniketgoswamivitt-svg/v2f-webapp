"use client";

import { Fragment, useState } from "react";
import { Check, CircleHelp, ClipboardCopy, LogOut, X } from "lucide-react";
import MatchForm from "./MatchForm";
import { CATEGORY_LABELS } from "../lib/lenderMatch";

const rupees = (n) => `₹${Math.round(n).toLocaleString("en-IN")}`;
const lakh = (n) => `₹${(n / 100000).toFixed(2)}L`;
const Mark = ({ ok }) =>
  ok === true ? <Check size={15} className="ok-yes" aria-label="Passes" /> : ok === false ? <X size={15} className="ok-no" aria-label="Fails" /> : <CircleHelp size={15} className="ok-maybe" aria-label="To confirm" />;

// Staff-only: every lender's verdict with the rule behind it, documents and BT limits.
export default function DeskTool() {
  const [state, setState] = useState({ status: "idle" });
  const [open, setOpen] = useState(null);
  const [copied, setCopied] = useState(false);

  const run = async (form) => {
    setState({ status: "loading" });
    try {
      const res = await fetch("/api/desk/assess", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const body = await res.json();
      if (res.status === 401) return window.location.reload();
      if (!res.ok) throw new Error(body.error);
      setState({ status: "done", ...body });
      setOpen(null);
    } catch (error) {
      setState({ status: "error", message: error.message });
    }
  };

  const signOut = async () => {
    await fetch("/api/desk/session", { method: "DELETE" });
    window.location.reload();
  };

  const copySummary = async () => {
    const fits = state.results.filter((r) => r.status !== "unlikely");
    const lines = [
      `V2F lender match${state.employer ? ` (${state.employer})` : ""}: salary ${rupees(state.profile.salary)}, obligations counted per lender.`,
      ...fits.map((r) => `${r.status === "likely" ? "✓" : "?"} ${r.name}: up to ${lakh(r.amount)}, ${r.tenure}m, EMI ~${rupees(r.emi)}`),
      `Unlikely: ${state.results.filter((r) => r.status === "unlikely").map((r) => r.name).join(", ") || "none"}`
    ];
    await navigator.clipboard.writeText(lines.join("\n"));
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="calc-card wide desk-tool">
      <div className="desk-head">
        <div>
          <h2>DSA desk</h2>
          <p>Full per-lender check for a salaried personal loan. Staff only: do not share screenshots of the rules.</p>
        </div>
        <button type="button" className="ghost-action" onClick={signOut}><LogOut size={16} /> Sign out</button>
      </div>

      <MatchForm extended busy={state.status === "loading"} submitLabel="Assess all lenders" onSubmit={run} />

      {state.status === "error" && <p className="form-error" role="alert">{state.message}</p>}

      {state.status === "done" && (
        <div className="desk-results">
          <div className="desk-bar">
            <span>
              {state.employer ? `Employer: ${state.employer}. ` : "No employer chosen: categories assumed. "}
              {state.results.filter((r) => r.status === "likely").length} likely, {state.results.filter((r) => r.status === "possible").length} possible.
            </span>
            <button type="button" className="ghost-action" onClick={copySummary}><ClipboardCopy size={16} /> {copied ? "Copied" : "Copy summary"}</button>
          </div>

          <div className="matrix-wrap">
            <table className="desk-table">
              <thead>
                <tr>
                  <th scope="col">Lender</th>
                  <th scope="col">Verdict</th>
                  <th scope="col">Category</th>
                  <th scope="col">Amount</th>
                  <th scope="col">Tenure</th>
                  <th scope="col">EMI</th>
                  <th scope="col">FOIR</th>
                  <th scope="col">Limited by</th>
                </tr>
              </thead>
              <tbody>
                {state.results.map((r) => (
                  <Fragment key={r.id}>
                    <tr className={`verdict-${r.status}`} onClick={() => setOpen(open === r.id ? null : r.id)}>
                      <th scope="row"><button type="button" className="row-toggle" aria-expanded={open === r.id}>{r.name}</button></th>
                      <td><span className={`fit-badge fit-${r.status}`}>{r.status}</span></td>
                      <td>{CATEGORY_LABELS[r.category] ?? r.category}<small> ({r.categorySource})</small></td>
                      <td>{r.amount ? lakh(r.amount) : "–"}</td>
                      <td>{r.tenure}m</td>
                      <td>{r.emi ? rupees(r.emi) : "–"}</td>
                      <td>{Math.round(r.foir * 100)}%</td>
                      <td>{r.limitedBy}</td>
                    </tr>
                    {open === r.id && (
                      <tr className="desk-detail">
                        <td colSpan={8}>
                          <div className="desk-detail-grid">
                            <div>
                              <h4>Checks</h4>
                              <ul className="check-rows">
                                {r.checks.map((c) => <li key={c.label}><Mark ok={c.ok} /> <b>{c.label}</b> {c.detail}</li>)}
                              </ul>
                              <p className="desk-meta">
                                Obligations counted {rupees(r.obligations)}/month at {r.rate}% assumed rate.
                                {r.assumed.length > 0 && ` Not in the guide, assumed: ${r.assumed.join(", ")}.`}
                              </p>
                            </div>
                            <div>
                              <h4>Lender notes</h4>
                              <ul>{r.notes.map((n) => <li key={n}>{n}</li>)}</ul>
                              {r.bt && (
                                <p className="desk-meta">
                                  BT: {r.bt.maxCount ? `up to ${r.bt.maxCount} loans` : ""}
                                  {r.bt.minEmis ? `, after ${r.bt.minEmis} EMIs` : ""}
                                  {r.bt.minMonths ? `, ${r.bt.minMonths} months' track` : ""}
                                  {r.bt.note ? `. ${r.bt.note}` : ""}
                                </p>
                              )}
                              <h4>Documents</h4>
                              <ul>{r.documents.map((d) => <li key={d}>{d}</li>)}</ul>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
