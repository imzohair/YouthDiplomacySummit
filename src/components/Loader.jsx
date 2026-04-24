import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function Loader({ onComplete }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // 1.2s delay + buffer for letters to animate in
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 600); // notify parent after wipe finishes
    }, 1800);
    return () => clearTimeout(timer);
  }, [onComplete]);

  const letterVariants = {
    hidden: { opacity: 0, scale: 0.6 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { type: 'spring', damping: 20, stiffness: 80 } 
    }
  };

  const containerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.3 }
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ 
            clipPath: "inset(0 0 100% 0)", 
            transition: { duration: 0.6, ease: "easeInOut" } 
          }}
          className="fixed inset-0 z-[9999] flex items-center justify-center p-0 m-0"
          style={{
            backgroundImage: 'url(/un-hall-bg.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          {/* Dark overlay to dim the background image */}
          <div className="absolute inset-0" style={{ background: 'rgba(5, 12, 35, 0.78)' }} />
          
          {/* Subtle vignette */}
          <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.55) 100%)' }} />

          {/* YDS letters with glow */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="relative z-10 flex flex-col items-center gap-4"
          >
            <div className="flex font-syne font-extrabold text-white text-[clamp(48px,10vw,96px)]" style={{ textShadow: '0 0 60px rgba(59,111,255,0.6), 0 0 120px rgba(59,111,255,0.3)' }}>
              <motion.span variants={letterVariants}>Y</motion.span>
              <motion.span variants={letterVariants}>D</motion.span>
              <motion.span variants={letterVariants}>S</motion.span>
            </div>
            <motion.div
              variants={letterVariants}
              className="font-inter font-light text-[13px] text-white/50 tracking-[0.3em] uppercase"
            >
              Youth Diplomacy Summit
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
