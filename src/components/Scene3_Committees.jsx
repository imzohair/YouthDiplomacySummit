import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import { useState, useRef } from 'react';

const committeesData = [
  {
    id: 'disec',
    acronym: 'UNGA-DISEC',
    name: 'Disarmament & International Security',
    topic: 'Reducing Global Armed Conflict & Nuclear Risks',
    agenda: 'Delegates will tackle the escalating threat of nuclear proliferation and state-sponsored armed conflict, forging consensus on disarmament frameworks.',
    top: '8%', left: '5%', radius: '28px 16px 32px 20px',
    color: '#3b6fff',
  },
  {
    id: 'unhrc',
    acronym: 'UNHRC',
    name: 'Human Rights Council',
    topic: 'Protection of Refugees & Human Rights in Conflict Zones',
    agenda: 'Addressing the global refugee crisis and enforcing international human rights law in active conflict regions.',
    top: '10%', left: '55%', radius: '16px 32px 20px 28px',
    color: '#8b5cf6',
  },
  {
    id: 'ecosoc',
    acronym: 'ECOSOC',
    name: 'Economic & Social Council',
    topic: 'Achieving SDGs in Developing Nations',
    agenda: 'Driving progress on Sustainable Development Goals, focusing on poverty alleviation, education, and economic growth in developing nations.',
    top: '52%', left: '15%', radius: '32px 20px 28px 16px',
    color: '#06b6d4',
  },
  {
    id: 'who',
    acronym: 'WHO',
    name: 'World Health Organization',
    topic: 'Global Health Preparedness Post-Pandemic',
    agenda: 'Strengthening international health systems, pandemic response protocols, and ensuring equitable vaccine distribution globally.',
    top: '55%', left: '60%', radius: '20px 28px 16px 32px',
    color: '#10b981',
  },
];

// Network line pairs (indices)
const networkEdges = [[0, 1], [0, 2], [1, 3], [2, 3], [0, 3], [1, 2]];

// 3D Tilt card wrapper (Desktop)
function TiltCard({ children, className, style, onClick, layoutId, whileHover, transition }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-60, 60], [8, -8]);
  const rotateY = useTransform(x, [-60, 60], [-8, 8]);

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };
  const handleMouseLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      ref={ref}
      layoutId={layoutId}
      className={className}
      style={{ ...style, rotateX, rotateY, transformPerspective: 800 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      whileHover={whileHover}
      transition={transition}
    >
      {children}
    </motion.div>
  );
}

// Mobile Card Component
function MobileCommitteeCard({ c, expanded, onToggle }) {
  return (
    <motion.div
      layout
      className="w-full rounded-[20px] cursor-pointer overflow-hidden deep-card p-5"
      style={{ borderTop: `2px solid ${c.color}55` }}
      onClick={onToggle}
      whileHover={{ scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
    >
      <div className="absolute top-0 left-0 w-full h-[3px] rounded-t-[20px]"
        style={{ background: `linear-gradient(90deg, ${c.color}, transparent)` }} />

      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-inter font-bold tracking-wider uppercase mb-2"
            style={{ background: `${c.color}18`, color: c.color, border: `1px solid ${c.color}33` }}>
            {c.acronym}
          </div>
          <div className="font-syne font-bold text-[15px] text-primary mb-1">{c.name}</div>
          <div className="font-inter font-light text-[12px] text-muted">{c.topic}</div>
        </div>
        <motion.span
          animate={{ rotate: expanded ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-[20px] mt-1 shrink-0"
          style={{ color: c.color }}
        >
          +
        </motion.span>
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 pt-4 border-t border-black/06"
          >
            <p className="font-inter font-light text-[13px] text-muted leading-relaxed mb-3">{c.agenda}</p>
            <div className="font-inter font-medium text-[11px] tracking-wider uppercase" style={{ color: c.color }}>
              Chair: TBA
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Scene3_Committees() {
  const [expandedId, setExpandedId] = useState(null);

  const getCoords = (c) => ({
    x: parseFloat(c.left),
    y: parseFloat(c.top),
  });

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } }
  };
  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 80, damping: 20 } }
  };

  return (
    <section id="committees" className="relative w-full py-16 md:py-24 z-10 overflow-hidden min-h-[900px] hatch-bg">
      <div className="container mx-auto px-5 md:px-8 relative h-full">

        {/* Watermark */}
        <div className="absolute top-0 left-5 md:left-8 font-syne font-extrabold text-[48px] md:text-[72px] text-primary opacity-[0.05] select-none pointer-events-none tracking-tight">
          Committees
        </div>

        <h2 className="font-syne font-bold text-[28px] md:text-[36px] text-primary relative z-10 mb-2 pt-6 md:pt-8" style={{ letterSpacing: '-0.01em' }}>
          Explore Committees
        </h2>
        <p className="font-inter text-[13px] md:text-[14px] text-muted mb-8">Click any panel to expand · {committeesData.length} active committees</p>

        {/* DESKTOP VIEW (Floating cards with SVG lines) */}
        <div className="hidden lg:block relative w-full h-[720px] mt-[40px]">
          {/* SVG Network Lines */}
          <svg
            className="absolute inset-8 pointer-events-none"
            style={{ width: 'calc(100% - 64px)', height: 'calc(100% - 64px)', zIndex: 5, top: 0 }}
          >
            {networkEdges.map(([ai, bi], idx) => {
              const a = getCoords(committeesData[ai]);
              const b = getCoords(committeesData[bi]);
              return (
                <motion.line
                  key={idx}
                  x1={`${a.x + 10}%`} y1={`${a.y + 5}%`}
                  x2={`${b.x + 10}%`} y2={`${b.y + 5}%`}
                  stroke="rgba(59,111,255,0.14)"
                  strokeWidth="1"
                  strokeDasharray="5 8"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, delay: idx * 0.1, ease: 'easeInOut' }}
                />
              );
            })}
          </svg>

          {/* Scattered Committee Cards */}
          <motion.div
            className="w-full h-full relative"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            {committeesData.map((c, i) => (
              <TiltCard
                key={c.id}
                layoutId={`committee-${c.id}-desktop`}
                variants={itemVariants}
                className={`absolute w-[260px] p-6 cursor-pointer overflow-hidden group hover-trigger deep-card ${i % 3 === 0 ? 'float-a' : i % 3 === 1 ? 'float-b' : 'float-c'}`}
                style={{
                  top: c.top,
                  left: c.left,
                  borderRadius: c.radius,
                  zIndex: expandedId === c.id ? 50 : 15,
                  animationDelay: `${(i * 0.8) % 5}s`,
                  borderTop: `2px solid ${c.color}44`,
                }}
                onClick={() => setExpandedId(expandedId === c.id ? null : c.id)}
                whileHover={{
                  scale: expandedId === c.id ? 1 : 1.04,
                  zIndex: 50,
                }}
                transition={{ type: 'spring', stiffness: 80, damping: 20 }}
              >
                {/* Color accent bar */}
                <div
                  className="absolute top-0 left-0 w-full h-[3px] rounded-t-[inherit]"
                  style={{ background: `linear-gradient(90deg, ${c.color}, transparent)` }}
                />

                {/* Acronym watermark */}
                <div className="absolute top-[-10px] right-[-10px] font-syne font-extrabold text-[42px] opacity-10 pointer-events-none select-none" style={{ color: c.color }}>
                  {c.acronym.split('-')[0]}
                </div>

                {/* Glow spot */}
                <div className="absolute inset-0 rounded-[20px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `radial-gradient(circle at 50% 0%, ${c.color}12, transparent 70%)` }}
                />

                {/* Committee badge */}
                <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-inter font-bold tracking-wider uppercase mb-3 relative z-10"
                  style={{ background: `${c.color}18`, color: c.color, border: `1px solid ${c.color}33` }}>
                  {c.acronym}
                </div>

                <motion.div layoutId={`title-${c.id}-desktop`} className="font-syne font-bold text-[15px] text-primary mt-1 relative z-10" style={{ letterSpacing: '0.01em' }}>
                  {c.name}
                </motion.div>
                <motion.div layoutId={`topic-${c.id}-desktop`} className="font-inter font-light text-[12px] text-muted mt-1.5 relative z-10 leading-snug">
                  {c.topic}
                </motion.div>

                <AnimatePresence>
                  {expandedId === c.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-4 pt-4 border-t border-accent/10 relative z-10"
                    >
                      <p className="font-inter font-light text-[12px] text-muted leading-relaxed mb-3">
                        {c.agenda}
                      </p>
                      <div className="font-inter font-medium text-[11px] tracking-wider uppercase" style={{ color: c.color }}>
                        Chair: TBA
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {!expandedId && (
                  <div className="mt-4 font-inter font-medium text-[12px] flex items-center gap-1 group-hover:gap-2 transition-all relative z-10" style={{ color: c.color }}>
                    Explore <span className="transform transition-transform text-[14px]">→</span>
                  </div>
                )}
              </TiltCard>
            ))}
          </motion.div>
        </div>

        {/* MOBILE VIEW (Grid of expandable cards) */}
        <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-4 relative mt-6">
          {committeesData.map((c) => (
            <MobileCommitteeCard
              key={c.id}
              c={c}
              expanded={expandedId === c.id}
              onToggle={() => setExpandedId(expandedId === c.id ? null : c.id)}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
