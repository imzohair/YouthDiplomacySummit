import { motion } from 'framer-motion';
import { useState, useMemo } from 'react';

const countries = [
  { code: 'in',  name: 'India',        flag: '🇮🇳' },
  { code: 'us',  name: 'USA',          flag: '🇺🇸' },
  { code: 'gb',  name: 'United Kingdom', flag: '🇬🇧' },
  { code: 'fr',  name: 'France',       flag: '🇫🇷' },
  { code: 'de',  name: 'Germany',      flag: '🇩🇪' },
  { code: 'ru',  name: 'Russia',       flag: '🇷🇺' },
  { code: 'cn',  name: 'China',        flag: '🇨🇳' },
  { code: 'br',  name: 'Brazil',       flag: '🇧🇷' },
  { code: 'jp',  name: 'Japan',        flag: '🇯🇵' },
  { code: 'za',  name: 'South Africa', flag: '🇿🇦' },
  { code: 'au',  name: 'Australia',    flag: '🇦🇺' },
  { code: 'ca',  name: 'Canada',       flag: '🇨🇦' },
  { code: 'ae',  name: 'UAE',          flag: '🇦🇪' },
  { code: 'il',  name: 'Israel',       flag: '🇮🇱' },
  { code: 'pk',  name: 'Pakistan',     flag: '🇵🇰' },
  { code: 'sa',  name: 'Saudi Arabia', flag: '🇸🇦' },
  { code: 'eg',  name: 'Egypt',        flag: '🇪🇬' },
  { code: 'ng',  name: 'Nigeria',      flag: '🇳🇬' },
  { code: 'mx',  name: 'Mexico',       flag: '🇲🇽' },
  { code: 'ar',  name: 'Argentina',    flag: '🇦🇷' },
  { code: 'kr',  name: 'South Korea',  flag: '🇰🇷' },
  { code: 'tr',  name: 'Turkey',       flag: '🇹🇷' },
  { code: 'it',  name: 'Italy',        flag: '🇮🇹' },
  { code: 'id',  name: 'Indonesia',    flag: '🇮🇩' },
];

// Deterministic scatter positions seeded per index
const scatterPos = [
  { x: 4,  y: 8  }, { x: 22, y: 3  }, { x: 45, y: 12 }, { x: 68, y: 5  }, { x: 82, y: 14 },
  { x: 10, y: 30 }, { x: 33, y: 25 }, { x: 56, y: 28 }, { x: 76, y: 32 }, { x: 90, y: 22 },
  { x: 2,  y: 52 }, { x: 20, y: 48 }, { x: 43, y: 55 }, { x: 62, y: 45 }, { x: 80, y: 58 },
  { x: 8,  y: 72 }, { x: 28, y: 68 }, { x: 50, y: 75 }, { x: 70, y: 65 }, { x: 88, y: 72 },
  { x: 15, y: 88 }, { x: 37, y: 84 }, { x: 60, y: 90 }, { x: 82, y: 86 },
];

const driftVariants = ['drift-a', 'drift-b', 'float-a', 'float-b', 'float-c'];

export default function Scene4_Countries() {
  const [hovered, setHovered] = useState(null);

  return (
    <section id="countries" className="relative w-full z-10 overflow-hidden stripe-bg" style={{ minHeight: '780px' }}>

      {/* Faint radiating circle in bg */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] rounded-full border border-[#3b6fff]/06 opacity-40" />
        <div className="absolute w-[400px] h-[400px] rounded-full border border-[#3b6fff]/08 opacity-30" />
        <div className="absolute w-[200px] h-[200px] rounded-full border border-[#3b6fff]/10 opacity-20" />
      </div>

      <div className="container mx-auto px-8 relative h-full">

        {/* Heading */}
        <div className="pt-24 pb-8 text-center relative z-20">
          <span className="section-accent mx-auto" />
          <h2 className="font-syne font-extrabold text-[clamp(36px,5vw,56px)] text-primary" style={{ letterSpacing: '-0.02em' }}>
            Participating Nations
          </h2>
          <p className="font-inter text-[15px] text-muted mt-3">
            {countries.length} delegations · Global representation
          </p>
        </div>

        {/* Scatter field */}
        <div className="relative w-full" style={{ height: '520px' }}>
          {countries.map((c, i) => {
            const pos = scatterPos[i];
            const driftClass = driftVariants[i % driftVariants.length];
            // stagger the animation-delay so they don't all sync
            const delay = `${(i * 0.7) % 5}s`;
            return (
              <motion.div
                key={c.code}
                className={`absolute ${driftClass} hover-trigger`}
                style={{
                  left: `${pos.x}%`,
                  top:  `${pos.y}%`,
                  animationDelay: delay,
                  zIndex: hovered === c.code ? 50 : 10,
                }}
                initial={{ opacity: 0, scale: 0.7 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: i * 0.04, duration: 0.5, ease: 'easeOut' }}
                onMouseEnter={() => setHovered(c.code)}
                onMouseLeave={() => setHovered(null)}
              >
                {/* Capsule node */}
                <div className="country-node flex items-center gap-2 px-4 py-2 whitespace-nowrap select-none">
                  <span className="text-[20px] leading-none">{c.flag}</span>
                  <span className="font-inter font-semibold text-[13px] text-primary" style={{ letterSpacing: '0.01em' }}>
                    {c.name}
                  </span>
                </div>

                {/* Tooltip on hover */}
                {hovered === c.code && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.93 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 18 }}
                    className="absolute top-[calc(100%+8px)] left-1/2 -translate-x-1/2 deep-card px-4 py-3 pointer-events-none z-50 text-center min-w-[140px]"
                  >
                    <div className="font-syne font-bold text-[13px] text-primary">{c.name}</div>
                    <div className="font-inter text-[11px] text-muted mt-0.5">5 Delegates</div>
                    <div className="font-inter text-[11px] text-accent mt-1">UNHRC</div>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
