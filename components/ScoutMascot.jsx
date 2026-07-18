"use client";

import { useEffect, useRef, useState } from "react";

const TARGET_SELECTOR = [
  "a",
  "button",
  "input",
  "select",
  "textarea",
  ".offer-ticket",
  ".feature-card",
  ".policy-card",
  ".bank-card",
  ".blog-card",
  ".trust-card",
  ".compare-row",
  ".partner-cloud span",
  ".stat-strip div"
].join(",");

function getLabel(element) {
  const direct =
    element.getAttribute("aria-label") ||
    element.getAttribute("placeholder") ||
    element.getAttribute("title");

  if (direct) return direct.trim().slice(0, 28);

  const text = element.textContent?.replace(/\s+/g, " ").trim();
  return text ? text.slice(0, 28) : "Open";
}

function getScoutPosition(element) {
  const rect = element.getBoundingClientRect();
  const scoutWidth = 152;
  const scoutHeight = 178;
  const padding = 14;
  const preferLeft = rect.left > window.innerWidth * 0.56;
  const x = preferLeft ? rect.left - scoutWidth - 18 : rect.right + 18;
  const y = rect.top + rect.height / 2 - scoutHeight / 2;

  return {
    x: Math.max(padding, Math.min(window.innerWidth - scoutWidth - padding, x)),
    y: Math.max(84, Math.min(window.innerHeight - scoutHeight - padding, y)),
    flip: preferLeft
  };
}

export default function ScoutMascot() {
  const [state, setState] = useState({
    x: 28,
    y: 128,
    active: false,
    label: "Loan Saathi",
    flip: false,
    phase: "idle"
  });
  const activeTarget = useRef(null);
  const walkTimer = useRef(null);
  const holdTimer = useRef(null);

  useEffect(() => {
    function activate(target) {
      if (!target || target.closest(".scout-wrap")) return;

      const position = getScoutPosition(target);

      if (activeTarget.current && activeTarget.current !== target) {
        activeTarget.current.classList.remove("scout-open");
      }

      target.classList.add("scout-open");
      activeTarget.current = target;
      window.clearTimeout(walkTimer.current);
      window.clearTimeout(holdTimer.current);

      setState({
        ...position,
        active: true,
        label: getLabel(target),
        phase: "walking"
      });

      walkTimer.current = window.setTimeout(() => {
        setState((current) => ({ ...current, phase: "opening" }));
        holdTimer.current = window.setTimeout(() => {
          setState((current) => ({ ...current, phase: "holding" }));
        }, 540);
      }, 560);
    }

    function findTarget(event) {
      const target = event.target?.closest?.(TARGET_SELECTOR);
      if (target) activate(target);
    }

    function soften() {
      window.clearTimeout(walkTimer.current);
      window.clearTimeout(holdTimer.current);
      activeTarget.current?.classList.remove("scout-open");
      activeTarget.current = null;
      setState((current) => ({ ...current, active: false, label: "Loan Saathi", phase: "idle" }));
    }

    document.addEventListener("pointerover", findTarget);
    document.addEventListener("focusin", findTarget);
    document.addEventListener("touchstart", findTarget, { passive: true });
    document.addEventListener("click", findTarget, true);
    document.addEventListener("pointerout", soften);

    return () => {
      window.clearTimeout(walkTimer.current);
      window.clearTimeout(holdTimer.current);
      activeTarget.current?.classList.remove("scout-open");
      document.removeEventListener("pointerover", findTarget);
      document.removeEventListener("focusin", findTarget);
      document.removeEventListener("touchstart", findTarget);
      document.removeEventListener("click", findTarget, true);
      document.removeEventListener("pointerout", soften);
    };
  }, []);

  const phaseClass =
    state.phase === "walking"
      ? "walking"
      : state.phase === "opening"
        ? "opening"
        : state.phase === "holding"
          ? "holding"
          : "";

  return (
    <div
      className={`scout-wrap ${state.active ? "active" : ""} ${state.flip ? "flip" : ""} ${phaseClass}`}
      style={{ "--scout-x": `${state.x}px`, "--scout-y": `${state.y}px` }}
      aria-hidden="true"
    >
      <svg className="scout" viewBox="0 0 300 300" role="img">
        <defs>
          <linearGradient id="kurtaGradient" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#fff0d8" />
            <stop offset="100%" stopColor="#ffd4a3" />
          </linearGradient>
          <linearGradient id="vestGradient" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#ff9b45" />
            <stop offset="100%" stopColor="#f47c20" />
          </linearGradient>
          <linearGradient id="navyGradient" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#173b60" />
            <stop offset="100%" stopColor="#0a1d34" />
          </linearGradient>
          <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#07182c" floodOpacity="0.28" />
          </filter>
        </defs>

        <ellipse cx="152" cy="270" rx="74" ry="13" fill="#07182c" opacity="0.18" />
        <path className="pull-rope" d="M244 214C267 204 283 189 294 170" fill="none" stroke="#148b64" strokeWidth="5" strokeLinecap="round" strokeDasharray="7 7" />

        <g filter="url(#softShadow)">
          <path d="M89 232c10-44 29-68 64-68 39 0 58 24 69 68-24 18-99 18-133 0Z" fill="url(#navyGradient)" />
          <path d="M119 170c12-9 56-9 69 0l-12 77h-45l-12-77Z" fill="url(#vestGradient)" />
          <path d="M138 168h29l-4 79h-20l-5-79Z" fill="url(#kurtaGradient)" />
          <path d="M151 170v72" stroke="#d28a5a" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
          <path d="M124 190h17v16h-17zM166 190h17v16h-17z" fill="#ffe4c9" opacity="0.92" />
          <path d="M134 179c9 7 28 7 37 0" fill="none" stroke="#148b64" strokeWidth="5" strokeLinecap="round" />
          <circle cx="153" cy="207" r="12" fill="#fff7ec" stroke="#173b60" strokeWidth="4" />
          <text x="153" y="213" textAnchor="middle" fontSize="17" fontWeight="900" fill="#f47c20">₹</text>

          <path className="left-arm" d="M95 204c-24 7-39 22-45 44" fill="none" stroke="#173b60" strokeWidth="16" strokeLinecap="round" />
          <path className="right-arm" d="M211 203c23 6 37 20 43 39" fill="none" stroke="#173b60" strokeWidth="16" strokeLinecap="round" />
          <circle cx="50" cy="249" r="13" fill="#c9855c" />
          <circle className="pull-hand" cx="255" cy="243" r="13" fill="#c9855c" />
          <g className="hold-card">
            <rect x="219" y="214" width="36" height="46" rx="7" fill="#fff8e8" stroke="#173b60" strokeWidth="3" />
            <rect className="open-page" x="225" y="220" width="24" height="32" rx="4" fill="#fffef9" stroke="#f47c20" strokeWidth="2" />
            <path d="M225 221l12 10 12-10" fill="none" stroke="#148b64" strokeWidth="2.3" strokeLinecap="round" />
          </g>

          <rect x="207" y="214" width="42" height="52" rx="8" fill="#fff3df" stroke="#173b60" strokeWidth="5" />
          <path d="M217 230h19M217 243h16M217 256h21" stroke="#f47c20" strokeWidth="4" strokeLinecap="round" />

          <path d="M111 109c-2-39 18-67 43-67s45 28 42 67c-2 34-20 54-43 54s-40-20-42-54Z" fill="#c9855c" />
          <path d="M111 108c5-29 20-44 45-44 20 0 34 14 40 43-16-4-28-12-36-25-15 17-31 25-49 26Z" fill="#30201d" />
          <circle cx="135" cy="119" r="5" fill="#0a1d34" />
          <circle cx="171" cy="119" r="5" fill="#0a1d34" />
          <path d="M138 142c10 9 23 9 33 0" fill="none" stroke="#7a3026" strokeWidth="5" strokeLinecap="round" />
          <path d="M149 125l-5 11h11" fill="none" stroke="#a9694b" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M151 101l5 8h-10Z" fill="#f47c20" />

          <path d="M118 95c7-14 20-21 36-21 16 0 28 7 36 21-18 7-35 8-54 6-11-1-18-1-18-6Z" fill="#b23b2b" />
          <path d="M124 94c8-7 17-10 28-10 10 0 18 2 24 8-11 7-22 10-34 10-10 0-18-3-18-8Z" fill="#ef5b4f" />

          <path d="M89 82c17-31 42-47 73-43 25 3 43 19 53 47-38 13-80 11-126-4Z" fill="url(#navyGradient)" />
          <path d="M84 85c37 14 84 17 137 3" fill="none" stroke="#f47c20" strokeWidth="10" strokeLinecap="round" />
          <path d="M112 92c25 6 53 6 83 0" fill="none" stroke="#148b64" strokeWidth="5" strokeLinecap="round" />
          <circle cx="152" cy="53" r="13" fill="#f47c20" />

          <g className="compass">
            <circle cx="82" cy="177" r="20" fill="#f9fbff" stroke="#173b60" strokeWidth="5" />
            <path d="M82 161l8 20-20-8 20 8-8 12" fill="none" stroke="#f47c20" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </g>

          <path d="M119 248h25l-4 18h-31c0-9 4-15 10-18ZM164 248h25c7 3 10 9 10 18h-31l-4-18Z" fill="#4d2d23" />
        </g>
      </svg>
      <span className="scout-bubble">{state.label}</span>
    </div>
  );
}
