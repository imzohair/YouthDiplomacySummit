import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import { useState, useRef } from 'react';

const committeesData = [
  { id: 'unga',    acronym: 'UNGA',     name: 'General Assembly', topic: 'Global Disarmament',    top: '10%', left: '5%',  radius: '28px 16px 32px 20px' },
  { id: 'unsc',    acronym: 'UNSC',     name: 'Security Council', topic: 'Cyber Warfare',          top: '40%', left: '25%', radius: '16px 32px 20px 28px' },
  { id: 'hrc',     acronym: 'UNHRC',    name: 'Human Rights',     topic: 'Refugee Protection',    top: '5%',  left: '45%', radius: '32px 20px 28px 16px' },
  { id: 'unep',    acronym: 'UNEP',     name: 'Environment',      topic: 'Climate Reparations',   top: '55%', left: '60%', radius: '20px 28px 16px 32px' },
  { id: 'who',     acronym: 'WHO',      name: 'World Health',     topic: 'Pandemic Response',     top: '20%', left: '75%', radius: '28px 32px 20px 16px' },
  { id: 'unicef',  acronym: 'UNICEF',   name: 'Childrens Fund',   topic: 'Education Access',      top: '80%', left: '10%', radius: '16px 20px 32px 28px' },
  { id: 'imf',     acronym: 'IMF',      name: 'Monetary Fund',    topic: 'Sovereign Debt Crisis', top: '85%', left: '40%', radius: '32px 16px 28px 20px' },
  { id: 'interpol',acronym: 'INTERPOL', name: 'Intl Police',      topic: 'Transnational Crime',   top: '75%', left: '80%', radius: '20px 16px 28px 32px' },
];

// Network line pairs (indices)
const networkEdges = [[0,1],[1,2],[2,4],[3,4],[1,5],[3,6],[4,7],[0,2],[6,7]];

// 3D Tilt card wrapper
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

export default function Scene3_Committees() {
  const [expandedId, setExpandedId] = useState(null);

  // Convert % strings to numbers for SVG line drawing
  const getCoords = (c) => ({
    x: parseFloat(c.left),
    y: parseFloat(c.top),
  });

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08 } }
  };
  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 80, damping: 20 } }
  };

  return (
    <section id="committees" className="relative w-full py-24 z-10 overflow-hidden min-h-[900px] hatch-bg">
      <div className="container mx-auto px-8 relative h-full">

        {/* Watermark */}
        <div className="absolute top-0 left-8 font-syne font-extrabold text-[72px] text-primary opacity-[0.05] select-none pointer-events-none tracking-tight">
          Committees
        </div>

        <h2 className="font-syne font-bold text-[36px] text-primary relative z-10 mb-2 pt-8" style={{ letterSpacing: '-0.01em' }}>
          Explore Committees
        </h2>
        <p className="font-inter text-[14px] text-muted mb-8">Click any panel to expand · {committeesData.length} active committees</p>

        {/* SVG Network Lines */}
        <svg
          className="absolute inset-8 pointer-events-none"
          style={{ width: 'calc(100% - 64px)', height: 'calc(100% - 64px)', zIndex: 5, top: 80 }}
        >
          {networkEdges.map(([ai, bi], idx) => {
            const a = getCoords(committeesData[ai]);
            const b = getCoords(committeesData[bi]);
            return (
              <motion.line
                key={idx}
                x1={`${a.x}%`} y1={`${a.y}%`}
                x2={`${b.x}%`} y2={`${b.y}%`}
                stroke="rgba(59,111,255,0.12)"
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
          className="relative w-full h-[700px] flex md:block flex-col gap-6 md:gap-0 mt-[40px]"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {committeesData.map((c, i) => (
            <TiltCard
              key={c.id}
              layoutId={`committee-${c.id}`}
              variants={itemVariants}
              className={`md:absolute w-full md:w-[240px] p-6 cursor-pointer overflow-hidden group hover-trigger deep-card ${i % 3 === 0 ? 'float-a' : i % 3 === 1 ? 'float-b' : 'float-c'}`}
              style={{
                top: c.top,
                left: c.left,
                borderRadius: c.radius,
                zIndex: expandedId === c.id ? 50 : 15,
                animationDelay: `${(i * 0.8) % 5}s`,
              }}
              onClick={() => setExpandedId(expandedId === c.id ? null : c.id)}
              whileHover={{
                scale: expandedId === c.id ? 1 : 1.04,
                zIndex: 50,
              }}
              transition={{ type: 'spring', stiffness: 80, damping: 20 }}
            >
              {/* Acronym watermark */}
              <div className="absolute top-[-10px] right-[-10px] font-syne font-extrabold text-[52px] text-accent opacity-10 pointer-events-none select-none">
                {c.acronym}
              </div>

              {/* Glow spot */}
              <div className="absolute inset-0 rounded-[20px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: 'radial-gradient(circle at 50% 0%, rgba(59,111,255,0.08), transparent 70%)' }}
              />

              <motion.div layoutId={`title-${c.id}`} className="font-syne font-bold text-[16px] text-primary mt-2 relative z-10" style={{ letterSpacing: '0.01em' }}>
                {c.name}
              </motion.div>
              <motion.div layoutId={`topic-${c.id}`} className="font-inter font-light text-[13px] text-muted mt-1 relative z-10">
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
                      This committee will serve as the premier forum for debating {c.topic.toLowerCase()}, requiring delegates to forge consensus amidst severe ideological divides.
                    </p>
                    <div className="font-inter font-medium text-[11px] text-accent tracking-wider uppercase">
                      Chair: TBA
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {!expandedId && (
                <div className="mt-4 font-inter font-medium text-[12px] text-accent flex items-center gap-1 group-hover:gap-2 transition-all relative z-10">
                  Explore <span className="transform transition-transform text-[14px]">→</span>
                </div>
              )}
            </TiltCard>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
