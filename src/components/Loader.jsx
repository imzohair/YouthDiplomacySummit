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
          className="fixed inset-0 bg-primary z-[9999] flex items-center justify-center p-0 m-0"
        >
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex font-syne font-extrabold text-white text-[clamp(48px,10vw,96px)]"
          >
            <motion.span variants={letterVariants}>Y</motion.span>
            <motion.span variants={letterVariants}>D</motion.span>
            <motion.span variants={letterVariants}>S</motion.span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
