import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Target: April 20, 2026 at 11:59 PM IST
const DEADLINE = new Date('2026-04-20T23:59:59+05:30').getTime();

function useCountdown(target) {
  const [timeLeft, setTimeLeft] = useState(() => {
    const diff = target - Date.now();
    return diff > 0 ? diff : 0;
  });

  useEffect(() => {
    if (timeLeft <= 0) return;
    const interval = setInterval(() => {
      const diff = target - Date.now();
      setTimeLeft(diff > 0 ? diff : 0);
    }, 1000);
    return () => clearInterval(interval);
  }, [target, timeLeft]);

  const days    = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
  const hours   = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

  return { days, hours, minutes, seconds, expired: timeLeft <= 0 };
}

function TimeUnit({ value, label }) {
  const display = String(value).padStart(2, '0');
  const [prev, setPrev] = useState(display);
  const [flip, setFlip] = useState(false);

  useEffect(() => {
    if (display !== prev) {
      setFlip(true);
      const t = setTimeout(() => {
        setPrev(display);
        setFlip(false);
      }, 300);
      return () => clearTimeout(t);
    }
  }, [display, prev]);

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="relative w-[56px] h-[64px] flex items-center justify-center">
        {/* Card body */}
        <div className="absolute inset-0 rounded-[12px] bg-white/20 backdrop-blur-[8px] border border-white/30 shadow-inner" />
        
        {/* Animated number */}
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={display}
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            className="relative font-syne font-extrabold text-[32px] text-white tabular-nums z-10"
          >
            {display}
          </motion.span>
        </AnimatePresence>

        {/* Center fold line */}
        <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-black/10 z-20 pointer-events-none" />
      </div>
      <span className="font-inter font-medium text-[9px] uppercase tracking-[0.18em] text-white/60">
        {label}
      </span>
    </div>
  );
}

export default function CountdownBanner() {
  const { days, hours, minutes, seconds, expired } = useCountdown(DEADLINE);
  const [dismissed, setDismissed] = useState(false);

  if (expired || dismissed) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -80, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 80, damping: 18, delay: 4 }}
        className="fixed top-0 left-0 right-0 z-[8999] h-[80px] flex items-center justify-center px-6"
        style={{
          background: 'linear-gradient(90deg, #1a2a5e 0%, #3b6fff 50%, #1a2a5e 100%)',
        }}
      >
        {/* Subtle animated shimmer */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.06) 50%, transparent 100%)',
            backgroundSize: '200% 100%',
          }}
          animate={{ backgroundPositionX: ['0%', '200%'] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        />

        {/* Left: label */}
        <div className="flex items-center gap-3 mr-8 shrink-0">
          <div className="w-[6px] h-[6px] rounded-full bg-[#c9a84c] ring-4 ring-[#c9a84c]/25 animate-pulse" />
          <div>
            <span className="font-inter font-semibold text-[13px] text-white">
              Early-Bird Registration
            </span>
            <span className="font-inter font-light text-[12px] text-white/60 ml-2">
              closes April 20
            </span>
          </div>
        </div>

        {/* Center: timer */}
        <div className="flex items-center gap-4">
          <TimeUnit value={days}    label="Days"    />
          <span className="font-syne font-bold text-[22px] text-white/40 mb-4">:</span>
          <TimeUnit value={hours}   label="Hours"   />
          <span className="font-syne font-bold text-[22px] text-white/40 mb-4">:</span>
          <TimeUnit value={minutes} label="Min"     />
          <span className="font-syne font-bold text-[22px] text-white/40 mb-4">:</span>
          <TimeUnit value={seconds} label="Sec"     />
        </div>

        {/* Right: CTA */}
        <motion.a
          href="https://docs.google.com/forms/d/e/1FAIpQLSdhIlsF7XAuvD1tW1OS9gwYXLiPbXwNtth1hwLIlKGzHLScjw/viewform"
          target="_blank"
          whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(201,168,76,0.5)' }}
          whileTap={{ scale: 0.95 }}
          className="ml-8 px-5 py-2 bg-[#c9a84c] text-white font-inter font-semibold text-[13px] rounded-full shrink-0 hover-trigger transition-shadow"
        >
          Secure Spot →
        </motion.a>

        {/* Dismiss */}
        <button
          onClick={() => setDismissed(true)}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-[24px] h-[24px] rounded-full flex items-center justify-center bg-white/10 hover:bg-white/20 text-white/60 hover:text-white transition-colors text-[14px] font-inter hover-trigger"
          aria-label="Close countdown"
        >
          ×
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
