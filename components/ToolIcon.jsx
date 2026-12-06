// V2F's own icon set: two-tone line drawings on a 48-unit grid. Navy lines draw themselves in
// when the icon appears; the orange accent (currentColor) carries the tool's colour. Groups named
// a-* play once on appear and h-* play when the card around the icon is hovered or focused
// (styles in app/globals.css, "Tool icons").

const L = { className: "ti-line", pathLength: 1 };
const B = { className: "ti-line ti-body", pathLength: 1 };
const W = { className: "ti-white", pathLength: 1 };
const pivot = (x, y) => ({ transformBox: "view-box", transformOrigin: `${x}px ${y}px` });

const Rupee = ({ x, y }) => (
  <path {...W} d={`M${x - 2.6} ${y - 3.4}h5.2M${x - 2.6} ${y - 1.2}h5.2M${x - 2.2} ${y - 3.4}c3.4 0 3.4 4.4 0 4.4h-.4l3.8 3.6`} />
);

const drawings = {
  personal: (
    <>
      <g className="a-pop">
        <g className="h-flip">
          <circle className="ti-accent" cx="21" cy="11" r="7" />
          <Rupee x={21} y={11} />
        </g>
      </g>
      <path {...L} d="M10 17 31 9l3 8" />
      <rect {...B} x="5" y="17" width="35" height="24" rx="5" />
      <rect {...L} className="ti-line ti-soft-fill" x="29" y="25" width="13" height="8" rx="3" />
      <circle className="ti-accent" cx="34" cy="29" r="1.7" />
    </>
  ),
  usedcar: (
    <>
      <path {...L} d="M2 41h44" />
      <path {...B} d="M4 35v-5.5a3 3 0 0 1 2-2.8l3.6-8.4A4 4 0 0 1 13.3 16H28.5l8.3 9.5H41a3 3 0 0 1 3 3V35Z" />
      <path className="ti-soft" d="M12.3 25.5 15 19.5h7.5v6Z" />
      <path className="ti-soft" d="M25.5 19.5h2.2l5.2 6h-7.4Z" />
      <g className="h-bob">
        <circle {...B} cx="14" cy="35" r="4.6" />
        <circle {...B} cx="34" cy="35" r="4.6" />
        <circle className="ti-accent" cx="14" cy="35" r="1.7" />
        <circle className="ti-accent" cx="34" cy="35" r="1.7" />
      </g>
      <g className="a-pop">
        <g className="h-tilt" style={pivot(40, 3)}>
          <path className="ti-accent" d="M36 3h8v9.5l-4 3.5-4-3.5Z" />
          <circle cx="40" cy="7" r="1.4" fill="#ffffff" />
        </g>
      </g>
    </>
  ),
  employer: (
    <>
      <path {...L} d="M4 41h40" />
      <rect {...B} x="9" y="7" width="22" height="34" rx="2" />
      <g className="a-fadein"><g className="h-blink">
        <rect className="ti-window" x="13" y="12" width="5" height="4" rx="1" />
        <rect className="ti-window" x="22" y="12" width="5" height="4" rx="1" />
        <rect className="ti-window" x="13" y="19" width="5" height="4" rx="1" />
        <rect className="ti-window" x="22" y="19" width="5" height="4" rx="1" />
        <rect className="ti-window" x="13" y="26" width="5" height="4" rx="1" />
        <rect className="ti-window" x="22" y="26" width="5" height="4" rx="1" />
      </g></g>
      <path {...L} d="M17 41v-6h6v6" />
      <g className="a-pop">
        <g className="h-bob">
          <circle className="ti-accent ti-ring" cx="36" cy="32" r="8.5" />
          <path {...W} className="ti-white ti-check" d="m32 32.3 2.7 2.7 5.1-5.3" />
        </g>
      </g>
    </>
  ),
  business: (
    <>
      <path {...L} d="M18 16v-4a2.5 2.5 0 0 1 2.5-2.5h7A2.5 2.5 0 0 1 30 12v4" />
      <g className="h-bob">
        <rect {...B} x="5" y="16" width="38" height="25" rx="4.5" />
        <path {...L} d="M5 27h38" />
        <g className="a-pop">
          <rect className="ti-accent" x="20.5" y="23.5" width="7" height="7" rx="2" />
        </g>
      </g>
    </>
  ),
  home: (
    <>
      <g className="h-smoke">
        <circle className="ti-soft" cx="34" cy="6" r="2" />
        <circle className="ti-soft" cx="37" cy="2.5" r="1.4" />
      </g>
      <path {...L} d="M31 15V9.5h4v9" />
      <rect {...B} x="11" y="21" width="26" height="20" rx="1.5" />
      <path {...L} d="M6 23 24 8.5 42 23" />
      <rect className="ti-soft" x="15" y="25" width="5" height="5" rx="1" />
      <g className="a-pop">
        <rect className="ti-accent" x="23" y="29" width="8" height="12" rx="1.5" />
      </g>
      <path {...L} d="M4 41h40" />
    </>
  ),
  lap: (
    <>
      <path {...L} d="M4 41h40" />
      <rect {...B} x="7" y="23" width="15" height="18" rx="1.5" />
      <path {...L} d="M4 25 14.5 15 25 25" />
      <rect className="ti-accent" x="12.5" y="32" width="5" height="9" rx="1" />
      <g className="h-bob"><g className="a-rise">
        <g><ellipse className="ti-accent" cx="35" cy="37.5" rx="8" ry="3" /><ellipse {...L} cx="35" cy="37.5" rx="8" ry="3" /></g>
        <g><ellipse className="ti-accent" cx="35" cy="32" rx="8" ry="3" /><ellipse {...L} cx="35" cy="32" rx="8" ry="3" /></g>
        <g><ellipse className="ti-accent" cx="35" cy="26.5" rx="8" ry="3" /><ellipse {...L} cx="35" cy="26.5" rx="8" ry="3" /></g>
      </g></g>
    </>
  ),
  transfer: (
    <>
      <rect {...B} x="4" y="9" width="25" height="17" rx="3.5" />
      <rect className="ti-accent" x="4.5" y="13.5" width="24" height="3.5" />
      <rect {...B} x="19" y="22" width="25" height="17" rx="3.5" />
      <rect className="ti-soft" x="23" y="27" width="6" height="4.5" rx="1.2" />
      <g className="h-nudge-r">
        <path className="ti-stroke-accent" pathLength="1" d="M33 5.5c5 0 8.5 3 8.5 8" />
        <path className="ti-stroke-accent" d="m38.5 11 3 3 3-3" />
      </g>
      <g className="h-nudge-l">
        <path className="ti-stroke-accent" pathLength="1" d="M15 42.5c-5 0-8.5-3-8.5-8" />
        <path className="ti-stroke-accent" d="m3.5 37 3-3 3 3" />
      </g>
    </>
  ),
  emi: (
    <>
      <rect {...B} x="10" y="4" width="28" height="40" rx="4.5" />
      <rect className="ti-soft" x="14" y="8.5" width="20" height="9" rx="2" />
      <path className="ti-stroke-accent h-digits" d="M18 13h5M27 13h3" />
      <g className="a-fadein"><g className="h-press">
        <circle className="ti-key" cx="17" cy="24" r="2.3" />
        <circle className="ti-key" cx="24" cy="24" r="2.3" />
        <circle className="ti-key" cx="31" cy="24" r="2.3" />
        <circle className="ti-key" cx="17" cy="31" r="2.3" />
        <circle className="ti-key" cx="24" cy="31" r="2.3" />
        <circle className="ti-key" cx="31" cy="31" r="2.3" />
        <circle className="ti-key" cx="17" cy="38" r="2.3" />
        <circle className="ti-key" cx="24" cy="38" r="2.3" />
        <circle className="ti-accent ti-key" cx="31" cy="38" r="2.3" />
      </g></g>
    </>
  ),
  eligibility: (
    <>
      <path {...L} d="M7 33a17 17 0 0 1 34 0" />
      <path className="ti-stroke-accent ti-thick" pathLength="1" d="M31.5 17.4A17 17 0 0 1 41 33" />
      <path {...L} d="M9 39h30" />
      <g className="a-sweep" style={pivot(24, 33)}>
        <g className="h-wiggle" style={pivot(24, 33)}>
          <path className="ti-needle" d="M24 33 33.5 21.5" />
        </g>
      </g>
      <circle className="ti-accent" cx="24" cy="33" r="3.4" />
    </>
  ),
  compare: (
    <>
      <path {...L} d="M24 11v28M15 41h18" />
      <circle className="ti-accent" cx="24" cy="8" r="2.4" />
      <g className="a-tilt" style={pivot(24, 13)}>
        <g className="h-tilt" style={pivot(24, 13)}>
          <path {...L} d="M8 13h32M8 13 3.5 25M8 13l4.5 12M40 13l-4.5 12M40 13l4.5 12" />
          <path className="ti-accent" d="M2.5 25h11a5.5 5.5 0 0 1-11 0Z" />
          <path className="ti-soft" d="M34.5 25h11a5.5 5.5 0 0 1-11 0Z" />
        </g>
      </g>
    </>
  ),
  documents: (
    <>
      <path {...B} d="M11 4h18l9 9v31H11Z" />
      <path {...L} d="M29 4v9h9" />
      <path className="ti-stroke-accent ti-check a-check" pathLength="1" d="m15 21 2.2 2.2 3.8-3.8" />
      <path className="ti-stroke-accent ti-check a-check" pathLength="1" d="m15 29 2.2 2.2 3.8-3.8" />
      <path className="ti-stroke-accent ti-check a-check" pathLength="1" d="m15 37 2.2 2.2 3.8-3.8" />
      <path {...L} d="M25 22h8M25 30h8M25 38h5" />
    </>
  ),
  phone: (
    <>
      <path {...B} d="M13 6h6l3.5 8.5-4.5 3a21 21 0 0 0 11 11l3-4.5 8.5 3.5v6a3 3 0 0 1-3 3C21 37 10 26 10 9a3 3 0 0 1 3-3Z" />
      <g className="h-wave">
        <path className="ti-stroke-accent" pathLength="1" d="M29 9a10 10 0 0 1 10 10" />
        <path className="ti-stroke-accent" pathLength="1" d="M29 3a16 16 0 0 1 16 16" />
      </g>
    </>
  ),
  receipt: (
    <>
      <path {...B} d="M10 4h24v38l-4-3-4 3-4-3-4 3-4-3-4 3Z" />
      <path {...L} d="M15 12h14M15 18h14M15 24h7" />
      <g className="a-pop">
        <g className="h-flip">
          <circle className="ti-accent ti-ring" cx="33" cy="31" r="8" />
          <Rupee x={33} y={31} />
        </g>
      </g>
    </>
  ),
  calendar: (
    <>
      <rect {...B} x="4" y="8" width="30" height="30" rx="4" />
      <path {...L} d="M4 17h30M12 4v8M26 4v8" />
      <rect className="ti-soft" x="9" y="22" width="5" height="4" rx="1" />
      <rect className="ti-soft" x="17" y="22" width="5" height="4" rx="1" />
      <rect className="ti-soft" x="9" y="29" width="5" height="4" rx="1" />
      <g className="a-pop">
        <circle className="ti-accent ti-ring" cx="35" cy="35" r="9.5" />
        <g className="h-spin" style={pivot(35, 35)}>
          <path className="ti-white" d="M35 29.5V35l3.5 2.2" />
        </g>
      </g>
    </>
  )
};

export default function ToolIcon({ name, size = 48, className = "" }) {
  return (
    <svg
      className={`ti ti-${name} ${className}`}
      width={size}
      height={size}
      viewBox="0 0 48 48"
      aria-hidden="true"
      focusable="false"
    >
      {drawings[name] ?? drawings.personal}
    </svg>
  );
}
