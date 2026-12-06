"use client";

import { useState } from "react";

export default function BankLogo({ lender, compact = false }) {
  const [available, setAvailable] = useState(Boolean(lender.logo));

  return (
    <span
      className={compact ? "bank-logo compact" : "bank-logo"}
      style={{ "--bank-accent": lender.accent }}
    >
      {available ? (
        <img
          src={lender.logo}
          className={lender.logoClass ?? ""}
          alt={`${lender.name} logo`}
          loading="lazy"
          onError={() => setAvailable(false)}
        />
      ) : (
        <span className="bank-logo-fallback">{lender.mark}</span>
      )}
    </span>
  );
}
