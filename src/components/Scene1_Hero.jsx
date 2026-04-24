import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import NSSLogo from './NSSLogo';

// Registration closes April 27, 2026 @ 11:59PM IST
const REG_DEADLINE = new Date('2026-04-27T23:59:59+05:30').getTime();

function useCountdown(target) {
  const calc = () => {
    const diff = target - Date.now();
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
    return {
      days:    Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours:   Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
      minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
      seconds: Math.floor((diff % (1000 * 60)) / 1000),
      expired: false,
    };
  };
  const [t, setT] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setT(calc()), 1000);
    return () => clearInterval(id);
  }, [target]);
  return t;
}

const SVGGlobe = ({ scrollYProgress }) => {
  const yParallax = useTransform(scrollYProgress, [0, 1], [0, 150]);

  const CX = 250, CY = 250;
  const RING_R = 180;   // main orbit ring radius

  // 18 dots evenly placed on the ring with slight size variation
  const DOT_COUNT = 18;
  const dots = Array.from({ length: DOT_COUNT }).map((_, i) => {
    const angle = (i / DOT_COUNT) * Math.PI * 2 - Math.PI / 2; // start from top
    // Alternate slightly inside/outside for depth feel
    const rVariance = (i % 3 === 0 ? 6 : i % 3 === 1 ? 0 : -4);
    const r = RING_R + rVariance;
    const size = i % 4 === 0 ? 5 : i % 4 === 1 ? 3.5 : i % 4 === 2 ? 4.5 : 3;
    return {
      id: i,
      x: CX + Math.cos(angle) * r,
      y: CY + Math.sin(angle) * r,
      size,
      opacity: i % 3 === 0 ? 0.9 : 0.55,
    };
  });

  // 6 secondary smaller dots slightly inside on the same ring
  const INNER_COUNT = 6;
  const innerDots = Array.from({ length: INNER_COUNT }).map((_, i) => {
    const angle = ((i / INNER_COUNT) * Math.PI * 2) + (Math.PI / INNER_COUNT) - Math.PI / 2;
    return {
      id: i,
      x: CX + Math.cos(angle) * (RING_R * 0.88),
      y: CY + Math.sin(angle) * (RING_R * 0.88),
    };
  });

  return (
    <motion.div style={{ y: yParallax }} className="relative w-full aspect-square max-w-[500px] flex items-center justify-center">
      
      {/* The whole ring + dots spin together */}
      <motion.svg
        viewBox="0 0 500 500"
        className="w-full h-full absolute inset-0"
        animate={{ rotate: 360 }}
        transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
      >
        {/* ── Outer dashed orbit ring ── */}
        <circle
          cx={CX} cy={CY} r={RING_R}
          fill="none"
          stroke="rgba(59,111,255,0.20)"
          strokeWidth="1.2"
          strokeDasharray="4 8"
        />

        {/* ── Inner faint ring ── */}
        <circle
          cx={CX} cy={CY} r={RING_R * 0.88}
          fill="none"
          stroke="rgba(59,111,255,0.08)"
          strokeWidth="1"
        />

        {/* ── Main orbit dots ── */}
        {dots.map(d => (
          <circle
            key={d.id}
            cx={d.x} cy={d.y} r={d.size}
            fill="#3b6fff"
            opacity={d.opacity}
          />
        ))}

        {/* ── Inner secondary dots ── */}
        {innerDots.map(d => (
          <circle
            key={d.id}
            cx={d.x} cy={d.y} r="2.5"
            fill="#3b6fff"
            opacity="0.3"
          />
        ))}
      </motion.svg>

      {/* ── Center YDS Logo — transparent PNG, static ── */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <img
          src="/yds-logo-transparent.png"
          alt="YDS Logo"
          style={{
            width: 260,
            height: 260,
            objectFit: 'contain',
            userSelect: 'none',
          }}
          draggable={false}
        />
      </div>

    </motion.div>
  );
};

// ── Prominent urgency countdown (shared on Hero + CTA) ──────────────────────
export function RegistrationCountdown({ dark = false }) {
  const { days, hours, minutes, seconds, expired } = useCountdown(REG_DEADLINE);

  const units = [
    { v: days,    l: 'Days' },
    { v: hours,   l: 'Hours' },
    { v: minutes, l: 'Min' },
    { v: seconds, l: 'Sec' },
  ];

  if (expired) {
    return (
      <div className={`flex items-center gap-3 ${dark ? 'text-white/60' : 'text-muted'}`}>
        <div className="w-2 h-2 rounded-full bg-red-500" />
        <span className="font-inter text-[13px]">Registration is now closed</span>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 3.8, duration: 0.7, ease: 'easeOut' }}
      className="flex flex-col gap-3"
    >
      {/* Header row */}
      <div className="flex items-center gap-2">
        {/* Pulsing ring + dot */}
        <span className="relative flex h-[10px] w-[10px]">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#e05050] opacity-60" />
          <span className="relative inline-flex rounded-full h-[10px] w-[10px] bg-[#e05050]" />
        </span>
        <span className={`font-inter font-semibold text-[12px] tracking-[0.18em] uppercase ${dark ? 'text-white/70' : 'text-[#e05050]'}`}>
          Registration closes in
        </span>
        <span className={`font-inter text-[11px] ${dark ? 'text-white/30' : 'text-muted/50'}`}>
          · Apr 27, 2026
        </span>
      </div>

      {/* Digit cards */}
      <div className="flex items-end gap-1.5">
        {units.map(({ v, l }, i) => (
          <div key={l} className="flex items-end gap-1.5">
            <div className="flex flex-col items-center gap-1">
              <motion.div
                key={v}
                initial={{ y: -8, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                className={`w-[58px] h-[56px] rounded-[14px] flex items-center justify-center
                  ${dark
                    ? 'bg-white/10 border border-white/15 shadow-[0_0_20px_rgba(59,111,255,0.15)]'
                    : 'bg-white border border-[#3b6fff]/12 shadow-[0_4px_20px_rgba(59,111,255,0.10)]'
                  }`}
              >
                <span className={`font-syne font-extrabold text-[26px] tabular-nums ${dark ? 'text-white' : 'text-primary'}`}>
                  {String(v).padStart(2, '0')}
                </span>
              </motion.div>
              <span className={`font-inter text-[9px] tracking-[0.14em] uppercase ${dark ? 'text-white/40' : 'text-muted/70'}`}>
                {l}
              </span>
            </div>
            {i < units.length - 1 && (
              <span className={`font-syne font-bold text-[22px] mb-6 ${dark ? 'text-white/25' : 'text-[#3b6fff]/25'}`}>:</span>
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );
}

// ── Compact inline timer for beside the date ───────────────────────────────
function CompactCountdown({ inline = false }) {
  const { days, hours, minutes, seconds, expired } = useCountdown(REG_DEADLINE);
  if (expired) return null;

  const units = [
    { v: days, l: 'D' }, { v: hours, l: 'H' },
    { v: minutes, l: 'M' }, { v: seconds, l: 'S' },
  ];

  // Inline horizontal mode: all on one row, used beside the heading
  if (inline) {
    return (
      <motion.div
        initial={{ opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2.2, duration: 0.6, ease: 'easeOut' }}
        className="inline-flex items-center gap-3 self-center ml-2 bg-white/50 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/40 shadow-sm"
      >
        {/* Label on left */}
        <div className="flex flex-col items-start mr-1">
          <div className="flex items-center gap-1.5">
            <span className="relative flex h-[6px] w-[6px]">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#e05050] opacity-60" />
              <span className="relative inline-flex rounded-full h-[6px] w-[6px] bg-[#e05050]" />
            </span>
            <span className="font-inter text-[9px] text-[#e05050] font-bold uppercase tracking-[0.15em] whitespace-nowrap">
              Reg. closes
            </span>
          </div>
        </div>
        
        {/* Digit row inline */}
        <div className="flex items-center gap-1.5">
          {units.map(({ v, l }, i) => (
            <div key={l} className="flex items-center gap-1.5">
              <div className="flex flex-col items-center gap-0.5">
                <motion.div
                  key={v}
                  initial={{ y: -4, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  className="w-[44px] h-[42px] bg-white border border-[#3b6fff]/15 rounded-[10px] shadow-[0_3px_12px_rgba(59,111,255,0.1)] flex items-center justify-center"
                >
                  <span className="font-syne font-extrabold text-[20px] text-primary tabular-nums">
                    {String(v).padStart(2, '0')}
                  </span>
                </motion.div>
                <span className="font-inter text-[8px] text-muted/50 uppercase tracking-wide">{l}</span>
              </div>
              {i < units.length - 1 && (
                <span className="font-syne font-bold text-[16px] text-[#3b6fff]/25 mb-3.5">:</span>
              )}
            </div>
          ))}
        </div>
      </motion.div>
    );
  }

  // Default: single horizontal row — label + digits side by side
  return (
    <motion.div
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 3.8, duration: 0.5, ease: 'easeOut' }}
      className="flex items-center gap-3 shrink-0"
    >
      {/* Pulsing dot + label */}
      <div className="flex items-center gap-1.5">
        <span className="relative flex h-[7px] w-[7px] shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#e05050] opacity-60" />
          <span className="relative inline-flex rounded-full h-[7px] w-[7px] bg-[#e05050]" />
        </span>
        <span className="font-inter text-[10px] text-[#e05050] font-bold uppercase tracking-[0.15em] whitespace-nowrap">
          Reg. closes
        </span>
      </div>

      {/* Digit cards */}
      <div className="flex items-center gap-1">
        {units.map(({ v: val, l }, i) => (
          <div key={l} className="flex items-center gap-1">
            <div className="flex flex-col items-center gap-0.5">
              <motion.div
                key={val}
                initial={{ y: -4, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                className="w-[40px] h-[38px] bg-white border border-[#3b6fff]/15 rounded-[8px] shadow-sm flex items-center justify-center"
              >
                <span className="font-syne font-extrabold text-[18px] text-primary tabular-nums">
                  {String(val).padStart(2, '0')}
                </span>
              </motion.div>
              <span className="font-inter text-[7px] text-muted/50 uppercase tracking-wide">{l}</span>
            </div>
            {i < units.length - 1 && (
              <span className="font-syne font-bold text-[14px] text-[#3b6fff]/25 mb-3">:</span>
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default function Scene1_Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const bgParallax = useTransform(scrollYProgress, [0, 1], [0, 250]);

  const titleLines = ["Youth", "Diplomacy", "Summit 2026"];

  return (
    <section ref={containerRef} id="home" className="relative w-full min-h-screen pt-[100px] md:pt-[120px] flex items-center pb-12">
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <motion.div 
          style={{ y: bgParallax }}
          className="absolute right-0 top-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full filter blur-[100px]"
          style={{ background: 'radial-gradient(ellipse, rgba(91,138,255,0.15), transparent)' }}
        />
      </div>
      
      <div className="container mx-auto px-5 md:px-8 w-full max-w-[1400px] flex flex-col md:flex-row relative z-10 gap-8 md:gap-0">
        
        {/* Left Column */}
        <div className="w-full md:w-[55%] flex flex-col justify-center text-center md:text-left items-center md:items-start md:pr-8">
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
            className="flex items-center gap-3 mb-6"
          >
            <NSSLogo size={36} />
            <span className="font-inter font-normal text-[11px] tracking-[0.3em] text-accent">NSS MJCET PRESENTS</span>
          </motion.div>

          {/* Title block */}
          <h1 className="font-syne font-extrabold text-[clamp(44px,10vw,88px)] text-primary leading-[1.1] mb-5">
            {['Youth', 'Diplomacy'].map((line, i) => (
              <span key={i} className="block overflow-visible">
                <motion.span
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: 'easeOut', delay: 1.6 + i * 0.15 }}
                  className="block"
                >
                  {line}
                </motion.span>
              </span>
            ))}
            <span className="block overflow-visible">
              <motion.span
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: 'easeOut', delay: 1.9 }}
                className="block"
              >
                Summit 2026
              </motion.span>
            </span>
          </h1>

          <div className="font-inter font-light text-[20px] text-muted mb-8 overflow-hidden h-[30px]">
            {"Deliberate. Debate. Decide.".split("").map((char, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 2.2 + (i * 0.02) }}
              >
                {char}
              </motion.span>
            ))}
          </div>

          {/* Clean date row — timer is now in the heading */}
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3 }}
            className="font-inter text-[12px] md:text-[13px] text-muted mb-8"
          >
            Event: <span className="text-primary font-medium">May 1–2, 2026</span> · MJCET, Hyderabad
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 3.4 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto"
          >
            <motion.a
              href="https://docs.google.com/forms/d/e/1FAIpQLSdhIlsF7XAuvD1tW1OS9gwYXLiPbXwNtth1hwLIlKGzHLScjw/viewform" target="_blank"
              whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(59,111,255,0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-br from-[#3b6fff] to-[#5b8aff] text-white rounded-full px-9 py-[14px] font-inter font-semibold text-[15px] hover-trigger transition-shadow duration-300 w-full sm:w-auto text-center shrink-0"
            >
              Enter the Summit
            </motion.a>
            
            <div className="flex items-center gap-4 mt-2 sm:mt-0">
              <a href="#about" className="font-inter text-[#3b6fff] text-[15px] hover:underline hover-trigger shrink-0 transition-colors">
                Explore ↓
              </a>

              {/* Thin vertical divider */}
              <div className="w-[1px] h-[40px] bg-black/10 shrink-0 hidden sm:block" />

              {/* Compact urgency timer — hidden on mobile */}
              <div className="hidden sm:block">
                <CompactCountdown />
              </div>
            </div>
          </motion.div>
          
          {/* Mobile urgency timer */}
          <div className="sm:hidden mt-8 w-full flex justify-center">
             <CompactCountdown />
          </div>
        </div>

        {/* Right Column */}
        <div className="w-full md:w-[45%] flex items-center justify-center relative mt-12 md:mt-0">
          <div className="scale-75 sm:scale-100 origin-center w-full flex justify-center">
            <SVGGlobe scrollYProgress={scrollYProgress} />
          </div>
        </div>

        {/* Floating absolute panels over the layout */}
        <motion.div 
          animate={{ y: [0, -8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[10%] right-[5%] md:right-[10%] glass-panel px-6 py-4 z-20 hidden md:block"
        >
          <div className="font-syne font-extrabold text-[28px] text-primary">400+ Delegates</div>
          <div className="font-inter text-[13px] text-muted">Expected Attendees</div>
        </motion.div>

        <motion.div 
          animate={{ y: [0, -6, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-[20%] left-[40%] md:left-[50%] glass-panel px-6 py-4 z-20 hidden md:block"
          style={{ rotate: "-2deg" }}
        >
          <div className="font-syne font-extrabold text-[28px] text-primary">12 Committees</div>
          <div className="font-inter text-[13px] text-muted">High-Stakes Councils</div>
        </motion.div>
      </div>
    </section>
  );
}
