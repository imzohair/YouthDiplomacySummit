import { motion } from 'framer-motion';
import { useState } from 'react';

const COMMITTEES = ['UNGA-DISEC', 'UNHRC', 'ECOSOC', 'WHO'];

const countries = [
  { code: 'us',  name: 'United States',  flag: '🇺🇸', committees: ['UNGA-DISEC', 'WHO'] },
  { code: 'cn',  name: 'China',          flag: '🇨🇳', committees: ['UNGA-DISEC', 'ECOSOC'] },
  { code: 'de',  name: 'Germany',        flag: '🇩🇪', committees: ['ECOSOC', 'WHO'] },
  { code: 'in',  name: 'India',          flag: '🇮🇳', committees: ['UNHRC', 'ECOSOC'] },
  { code: 'jp',  name: 'Japan',          flag: '🇯🇵', committees: ['UNGA-DISEC', 'WHO'] },
  { code: 'gb',  name: 'United Kingdom', flag: '🇬🇧', committees: ['UNGA-DISEC', 'UNHRC'] },
  { code: 'fr',  name: 'France',         flag: '🇫🇷', committees: ['UNHRC', 'WHO'] },
  { code: 'it',  name: 'Italy',          flag: '🇮🇹', committees: ['ECOSOC', 'UNHRC'] },
  { code: 'ru',  name: 'Russia',         flag: '🇷🇺', committees: ['UNGA-DISEC', 'ECOSOC'] },
  { code: 'ca',  name: 'Canada',         flag: '🇨🇦', committees: ['UNHRC', 'WHO'] },
  { code: 'br',  name: 'Brazil',         flag: '🇧🇷', committees: ['ECOSOC', 'UNHRC'] },
  { code: 'es',  name: 'Spain',          flag: '🇪🇸', committees: ['ECOSOC', 'WHO'] },
  { code: 'mx',  name: 'Mexico',         flag: '🇲🇽', committees: ['UNHRC', 'ECOSOC'] },
  { code: 'au',  name: 'Australia',      flag: '🇦🇺', committees: ['UNGA-DISEC', 'WHO'] },
  { code: 'kr',  name: 'South Korea',    flag: '🇰🇷', committees: ['UNGA-DISEC', 'ECOSOC'] },
  { code: 'tr',  name: 'Turkey',         flag: '🇹🇷', committees: ['UNHRC', 'ECOSOC'] },
  { code: 'id',  name: 'Indonesia',      flag: '🇮🇩', committees: ['ECOSOC', 'WHO'] },
  { code: 'nl',  name: 'Netherlands',    flag: '🇳🇱', committees: ['UNHRC', 'WHO'] },
  { code: 'sa',  name: 'Saudi Arabia',   flag: '🇸🇦', committees: ['UNGA-DISEC', 'UNHRC'] },
  { code: 'pl',  name: 'Poland',         flag: '🇵🇱', committees: ['UNGA-DISEC', 'ECOSOC'] },
];

// Deterministic scatter positions seeded per index
const scatterPos = [
  { x: 4,  y: 6  }, { x: 22, y: 2  }, { x: 45, y: 10 }, { x: 68, y: 4  }, { x: 83, y: 12 },
  { x: 10, y: 28 }, { x: 33, y: 23 }, { x: 56, y: 26 }, { x: 76, y: 30 }, { x: 90, y: 20 },
  { x: 2,  y: 50 }, { x: 20, y: 46 }, { x: 43, y: 53 }, { x: 62, y: 43 }, { x: 80, y: 56 },
  { x: 8,  y: 70 }, { x: 28, y: 66 }, { x: 50, y: 73 }, { x: 70, y: 63 }, { x: 88, y: 70 },
];

const driftVariants = ['drift-a', 'drift-b', 'float-a', 'float-b', 'float-c'];

const committeeColors = {
  'UNGA-DISEC': { bg: '#3b6fff', text: '#fff' },
  'UNHRC':      { bg: '#8b5cf6', text: '#fff' },
  'ECOSOC':     { bg: '#06b6d4', text: '#fff' },
  'WHO':        { bg: '#10b981', text: '#fff' },
};

export default function Scene4_Countries() {
  const [hovered, setHovered] = useState(null);
  const [selectedMobile, setSelectedMobile] = useState(null);

  return (
    <section id="countries" className="relative w-full z-10 overflow-hidden stripe-bg pt-16 md:pt-24 pb-16 md:pb-8" style={{ minHeight: '820px' }}>

      {/* Faint radiating circle in bg (Desktop) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none hidden md:flex">
        <div className="w-[600px] h-[600px] rounded-full border border-[#3b6fff]/06 opacity-40" />
        <div className="absolute w-[400px] h-[400px] rounded-full border border-[#3b6fff]/08 opacity-30" />
        <div className="absolute w-[200px] h-[200px] rounded-full border border-[#3b6fff]/10 opacity-20" />
      </div>

      <div className="container mx-auto px-5 md:px-8 relative h-full">

        {/* Heading */}
        <div className="text-center relative z-20 mb-10 md:mb-8">
          <span className="section-accent mx-auto" />
          <h2 className="font-syne font-extrabold text-[clamp(28px,5vw,56px)] text-primary" style={{ letterSpacing: '-0.02em' }}>
            Participating Nations
          </h2>
          <p className="font-inter text-[13px] md:text-[15px] text-muted mt-3">
            {countries.length} delegations · Hover / tap to see committees
          </p>
        </div>

        {/* DESKTOP VIEW: Scatter field */}
        <div className="relative w-full hidden md:block" style={{ height: '560px' }}>
          {countries.map((c, i) => {
            const pos = scatterPos[i];
            const driftClass = driftVariants[i % driftVariants.length];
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
                <div className="country-node flex items-center gap-2 px-4 py-2 whitespace-nowrap select-none cursor-pointer">
                  <span className="text-[20px] leading-none">{c.flag}</span>
                  <span className="font-inter font-semibold text-[13px] text-primary" style={{ letterSpacing: '0.01em' }}>
                    {c.name}
                  </span>
                </div>

                {/* Tooltip on hover — shows committees */}
                {hovered === c.code && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.93 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 18 }}
                    className="absolute top-[calc(100%+8px)] left-1/2 -translate-x-1/2 deep-card px-4 py-3 pointer-events-none z-50 text-center min-w-[170px]"
                  >
                    <div className="font-syne font-bold text-[13px] text-primary mb-2">{c.name}</div>
                    <div className="font-inter text-[10px] text-muted uppercase tracking-wider mb-2">Assigned Committees</div>
                    <div className="flex flex-col gap-1">
                      {c.committees.map((com) => (
                        <span
                          key={com}
                          className="font-inter font-semibold text-[11px] px-2 py-0.5 rounded-full"
                          style={{
                            background: committeeColors[com]?.bg + '22',
                            color: committeeColors[com]?.bg,
                            border: `1px solid ${committeeColors[com]?.bg}44`,
                          }}
                        >
                          {com}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* MOBILE VIEW: Grid */}
        <div className="md:hidden grid grid-cols-2 sm:grid-cols-3 gap-3 relative z-30">
          {countries.map((c, i) => (
            <motion.div
              key={c.code}
              className="relative"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.03, duration: 0.4, ease: 'easeOut' }}
            >
              {/* Country pill */}
              <button
                onClick={() => setSelectedMobile(selectedMobile === c.code ? null : c.code)}
                className="country-node w-full flex items-center gap-2 px-3 py-2.5 whitespace-nowrap select-none text-left"
              >
                <span className="text-[18px] sm:text-[20px] leading-none shrink-0">{c.flag}</span>
                <span className="font-inter font-semibold text-[12px] sm:text-[13px] text-primary truncate" style={{ letterSpacing: '0.01em' }}>
                  {c.name}
                </span>
              </button>

              {/* Tooltip / dropdown */}
              {selectedMobile === c.code && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 250, damping: 20 }}
                  className="absolute top-[calc(100%+6px)] left-0 deep-card px-4 py-3 z-50 min-w-[170px]"
                  style={{ pointerEvents: 'none' }}
                >
                  <div className="font-syne font-bold text-[12px] text-primary mb-1.5">{c.flag} {c.name}</div>
                  <div className="font-inter text-[10px] text-muted uppercase tracking-wider mb-2">Committees</div>
                  <div className="flex flex-col gap-1">
                    {c.committees.map((com) => (
                      <span
                        key={com}
                        className="font-inter font-semibold text-[10px] px-2 py-0.5 rounded-full"
                        style={{
                          background: committeeColors[com]?.bg + '22',
                          color: committeeColors[com]?.bg,
                          border: `1px solid ${committeeColors[com]?.bg}44`,
                        }}
                      >
                        {com}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

      </div>

      {/* Dismiss mobile tooltip on outside click */}
      {selectedMobile && (
        <div className="fixed inset-0 z-20 md:hidden" onClick={() => setSelectedMobile(null)} />
      )}
    </section>
  );
}
