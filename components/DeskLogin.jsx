"use client";

import { useState } from "react";
import { LockKeyhole } from "lucide-react";

export default function DeskLogin() {
  const [password, setPassword] = useState("");
  const [state, setState] = useState({ status: "idle" });

  const submit = async (event) => {
    event.preventDefault();
    setState({ status: "busy" });
    const res = await fetch("/api/desk/session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password })
    });
    if (res.ok) return window.location.reload();
    const body = await res.json().catch(() => ({}));
    setState({ status: "error", message: body.error || "Could not sign in." });
  };

  return (
    <form className="calc-card desk-login" onSubmit={submit}>
      <span className="tool-icon form"><LockKeyhole size={24} /></span>
      <h2>V2F staff sign-in</h2>
      <label>
        Desk password
        <input type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
      </label>
      {state.status === "error" && <p className="form-error" role="alert">{state.message}</p>}
      <button className="primary-action full" type="submit" disabled={state.status === "busy"}>
        {state.status === "busy" ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
}
