/**
 * NSSLogo — Inline SVG of the official National Service Scheme logo.
 * Blue outer ring with Hindi + English text arcs, red inner wheel, white spokes & nodes.
 * @param {number} size - diameter in pixels
 */
export default function NSSLogo({ size = 64, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="NSS MJCET Logo"
    >
      {/* ── Outer blue disc ── */}
      <circle cx="100" cy="100" r="100" fill="#2d35a0" />

      {/* ── White separation ring ── */}
      <circle cx="100" cy="100" r="72" fill="white" />

      {/* ── Red inner wheel ── */}
      <circle cx="100" cy="100" r="68" fill="#e02020" />

      {/* ── White spokes (8, every 45°) ── */}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i * 45 * Math.PI) / 180;
        const x1 = 100 + Math.cos(angle) * 14; // hub edge
        const y1 = 100 + Math.sin(angle) * 14;
        const x2 = 100 + Math.cos(angle) * 58; // rim
        const y2 = 100 + Math.sin(angle) * 58;
        return (
          <line
            key={i}
            x1={x1} y1={y1} x2={x2} y2={y2}
            stroke="white" strokeWidth="7" strokeLinecap="round"
          />
        );
      })}

      {/* ── White rim ring ── */}
      <circle cx="100" cy="100" r="58" fill="none" stroke="white" strokeWidth="6" />

      {/* ── White centre hub ── */}
      <circle cx="100" cy="100" r="13" fill="white" />

      {/* ── End node dots on spokes ── */}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i * 45 * Math.PI) / 180;
        const cx = 100 + Math.cos(angle) * 58;
        const cy = 100 + Math.sin(angle) * 58;
        return <circle key={i} cx={cx} cy={cy} r="6" fill="white" />;
      })}

      {/* ── Divider white ring between red and blue ── */}
      <circle cx="100" cy="100" r="69" fill="none" stroke="white" strokeWidth="3" />

      {/* ── Hindi text arc: राष्ट्रीय सेवा योजना (top) ── */}
      <defs>
        <path id="topArc" d="M 18,100 A 82,82 0 0,1 182,100" />
        <path id="botArc" d="M 22,108 A 78,78 0 0,0 178,108" />
      </defs>
      <text fill="white" className="font-bold" fontSize="13.5" fontFamily="serif" fontWeight="bold" letterSpacing="0.5">
        <textPath href="#topArc" startOffset="10%">
          राष्ट्रीय सेवा योजना
        </textPath>
      </text>

      {/* ── English text arc: NATIONAL SERVICE SCHEME (bottom) ── */}
      <text fill="white" fontSize="10" fontFamily="Arial, sans-serif" fontWeight="bold" letterSpacing="1.2">
        <textPath href="#botArc" startOffset="5%">
          NATIONAL SERVICE SCHEME
        </textPath>
      </text>
    </svg>
  );
}
