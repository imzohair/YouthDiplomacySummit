import { motion } from 'framer-motion';
import { useRef, useState } from 'react';
import { RegistrationCountdown } from './Scene1_Hero';
import NSSLogo from './NSSLogo';

const MagnetButton = ({ children, onClick, fullWidth = false }) => {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    setPos({ x: x * 0.35, y: y * 0.35 });
  };

  const handleMouseLeave = () => {
    setPos({ x: 0, y: 0 });
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      animate={{ x: pos.x, y: pos.y }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className={`bg-gradient-to-br from-[#3b6fff] to-[#6ba0ff] text-white font-inter font-semibold text-[15px] md:text-[16px] rounded-full px-10 md:px-12 py-4 hover-trigger relative ${
        fullWidth ? 'w-full sm:w-auto' : ''
      }`}
    >
      {/* Idle Pulse Ring */}
      <motion.div 
        className="absolute inset-0 rounded-full bg-accent -z-10"
        animate={{ opacity: [0, 0.4, 0], scale: [1, 1.2, 1.4] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut" }}
      />
      {children}
    </motion.button>
  );
};

export default function Scene9_CTA() {
  const words = "Your seat at the table awaits.".split(" ");

  // Seeded random stars
  const stars = Array.from({ length: 80 }).map((_, i) => {
    const val = (i * 9301 + 49297) % 233280 / 233280;
    return {
      x: val * 100,
      y: ((val * 9301) % 233280 / 233280) * 100,
      r: 1 + val,
      dur: 2 + val * 4,
      op: 0.3 + val * 0.4
    };
  });

  return (
    <section className="relative w-full min-h-screen flex flex-col pt-16 md:pt-20"
      style={{
        backgroundImage: 'url(/un-hall-bg.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center top',
      }}
    >
      {/* Dark overlay to dim the image and unify with site theme */}
      <div className="absolute inset-0" style={{ background: 'rgba(5, 12, 35, 0.82)' }} />
      {/* Subtle blue gradient tint on top */}
      <div className="absolute inset-0" style={{ background: 'linear-gradient(160deg, rgba(13,21,38,0.5) 0%, rgba(26,42,94,0.4) 60%, rgba(13,21,38,0.5) 100%)' }} />
      {/* Vignette */}
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.5) 100%)' }} />
      
      {/* Star field */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <svg w="100%" h="100%" className="w-full h-full">
          {stars.map((s, i) => (
            <motion.circle
              key={i}
              cx={`${s.x}%`} cy={`${s.y}%`} r={s.r}
              fill="white"
              opacity={s.op}
              animate={{ opacity: [s.op, s.op * 0.2, s.op] }}
              transition={{ duration: s.dur, repeat: Infinity, ease: "easeInOut" }}
            />
          ))}
        </svg>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center container mx-auto px-5 md:px-8 relative z-10 text-center py-12 md:py-0">
        
        {/* NSS MJCET Logo — center top */}
        <NSSLogo size={44} className="mb-4 opacity-90" />

        <motion.h2 
          className="font-syne font-extrabold text-white text-[clamp(32px,7vw,80px)] leading-[0.95] max-w-[800px] mx-auto mb-6 md:mb-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {words.map((w, i) => (
            <motion.span 
              key={i}
              className="inline-block mr-3"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { type: "spring", damping: 20, stiffness: 100, delay: i * 0.08 } }
              }}
            >
              {w}
            </motion.span>
          ))}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          viewport={{ once: true }}
          className="font-inter font-light text-[15px] md:text-[18px] text-white/60 mb-8 md:mb-12 max-w-[500px] px-4 md:px-0"
        >
          Finalize your delegation credentials. The global forum is preparing for assembly.
        </motion.p>

        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ delay: 1 }}
           viewport={{ once: true }}
           className="flex flex-col items-center gap-6 md:gap-8 w-full px-4 md:px-0"
        >
           <MagnetButton onClick={() => window.open('https://docs.google.com/forms/d/e/1FAIpQLSdhIlsF7XAuvD1tW1OS9gwYXLiPbXwNtth1hwLIlKGzHLScjw/viewform', '_blank')} fullWidth>
             Register Now
           </MagnetButton>
           
           {/* Live countdown — dark variant */}
           <RegistrationCountdown dark={true} />
        </motion.div>

      </div>

      {/* Footer */}
      <motion.footer 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="w-full bg-[#080f1e] border-t border-white/5 py-6 relative z-10 mt-auto"
      >
        <div className="container mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <NSSLogo size={36} />
            <span className="font-syne font-bold text-[14px] text-white">YDS 2026</span>
            <div className="w-[1px] h-[12px] bg-white/20"></div>
            <span className="font-inter font-normal text-[13px] text-white/50">NSS MJCET</span>
          </div>

          <div className="flex items-center gap-6">
            {['Committees', 'Agenda', 'Countries', 'Team'].map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`} className="font-inter text-[12px] text-white/40 hover:text-white/90 transition-colors">
                {l}
              </a>
            ))}
          </div>

          <div className="font-inter text-white/40 text-[12px]">
            Made with <span className="text-accent">♥</span> by NSS MJCET
          </div>
        </div>
      </motion.footer>

    </section>
  );
}
