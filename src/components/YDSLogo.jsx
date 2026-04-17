// YDS Logo — inline SVG component, no external dependencies
// Replicates: partial circle arc + "YDS" in blue gradient + UN emblem top-right
export default function YDSLogo({ size = 140 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Blue gradient matching the reference logo */}
        <linearGradient id="yds-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7EC8E3" />
          <stop offset="50%" stopColor="#4A90D9" />
          <stop offset="100%" stopColor="#1A4FBD" />
        </linearGradient>
      </defs>

      {/* ── Partial circle arc (open at top-right where UN emblem sits) ── */}
      {/* Arc goes from ~320° to ~80° (leaving gap at top-right) */}
      <path
        d="M 155 30 A 80 80 0 1 0 170 155"
        stroke="url(#yds-grad)"
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
        opacity="0.85"
      />

      {/* ── Y ── */}
      <text
        x="22"
        y="145"
        fontFamily="'Segoe UI', Arial, sans-serif"
        fontWeight="300"
        fontSize="88"
        fill="url(#yds-grad)"
        opacity="0.75"
      >Y</text>

      {/* ── D ── */}
      <text
        x="68"
        y="145"
        fontFamily="'Segoe UI', Arial, sans-serif"
        fontWeight="700"
        fontSize="88"
        fill="url(#yds-grad)"
      >D</text>

      {/* ── S ── */}
      <text
        x="126"
        y="145"
        fontFamily="'Segoe UI', Arial, sans-serif"
        fontWeight="700"
        fontSize="88"
        fill="url(#yds-grad)"
      >S</text>

      {/* ── UN Emblem (simplified) at top-right ── */}
      {/* Outer laurel circle */}
      <g transform="translate(148, 28) scale(0.55)">
        {/* Globe circle */}
        <circle cx="0" cy="0" r="22" stroke="#7EC8E3" strokeWidth="2" fill="none" opacity="0.9"/>
        {/* Meridian lines */}
        <ellipse cx="0" cy="0" rx="11" ry="22" stroke="#7EC8E3" strokeWidth="1.2" fill="none" opacity="0.8"/>
        <ellipse cx="0" cy="0" rx="19" ry="22" stroke="#7EC8E3" strokeWidth="1.2" fill="none" opacity="0.6"/>
        {/* Horizontal parallels */}
        <line x1="-22" y1="-11" x2="22" y2="-11" stroke="#7EC8E3" strokeWidth="1.2" opacity="0.8"/>
        <line x1="-22" y1="0"   x2="22" y2="0"   stroke="#7EC8E3" strokeWidth="1.2" opacity="0.8"/>
        <line x1="-22" y1="11"  x2="22" y2="11"  stroke="#7EC8E3" strokeWidth="1.2" opacity="0.8"/>
        {/* Laurel wreath — left side */}
        {[-70,-50,-30,-10,10,30,50,70].map((a, i) => {
          const rad = (a * Math.PI) / 180;
          const lx = -28 * Math.cos(rad);
          const ly = 28 * Math.sin(rad);
          return (
            <ellipse
              key={`l${i}`}
              cx={lx - 5}
              cy={ly}
              rx="4.5"
              ry="2"
              transform={`rotate(${a + 180}, ${lx - 5}, ${ly})`}
              fill="#7EC8E3"
              opacity="0.75"
            />
          );
        })}
        {/* Laurel wreath — right side */}
        {[-70,-50,-30,-10,10,30,50,70].map((a, i) => {
          const rad = (a * Math.PI) / 180;
          const lx = 28 * Math.cos(rad);
          const ly = 28 * Math.sin(rad);
          return (
            <ellipse
              key={`r${i}`}
              cx={lx + 5}
              cy={ly}
              rx="4.5"
              ry="2"
              transform={`rotate(${a}, ${lx + 5}, ${ly})`}
              fill="#7EC8E3"
              opacity="0.75"
            />
          );
        })}
        {/* Stem at the bottom */}
        <rect x="-3" y="22" width="6" height="6" rx="1" fill="#7EC8E3" opacity="0.7"/>
      </g>
    </svg>
  );
}
