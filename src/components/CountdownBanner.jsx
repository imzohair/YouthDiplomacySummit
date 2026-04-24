import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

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
  return {
    days:    Math.floor(timeLeft / (1000 * 60 * 60 * 24)),
    hours:   Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((timeLeft % (1000 * 60)) / 1000),
    expired: timeLeft <= 0,
  };
}

function TimeUnit({ value, label, compact = false }) {
  const display = String(value).padStart(2, '0');
  return (
    <div className="flex flex-col items-center gap-1">
      <div className={`relative flex items-center justify-center rounded-[10px] bg-white/20 backdrop-blur-[8px] border border-white/30 shadow-inner ${compact ? 'w-[40px] h-[44px]' : 'w-[48px] h-[56px] md:w-[56px] md:h-[64px]'}`}>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={display}
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            className={`font-syne font-extrabold text-white tabular-nums z-10 ${compact ? 'text-[20px]' : 'text-[24px] md:text-[32px]'}`}
          >
            {display}
          </motion.span>
        </AnimatePresence>
        <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-black/10 z-20 pointer-events-none" />
      </div>
      <span className={`font-inter font-medium uppercase tracking-[0.18em] text-white/60 ${compact ? 'text-[8px]' : 'text-[9px]'}`}>{label}</span>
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
        className="fixed top-0 left-0 right-0 z-[8999] flex items-center justify-between md:justify-center px-4 md:px-6 gap-3 md:gap-8"
        style={{
          background: 'linear-gradient(90deg, #1a2a5e 0%, #3b6fff 50%, #1a2a5e 100%)',
          height: '64px',
        }}
      >
        {/* Shimmer */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.06) 50%, transparent 100%)', backgroundSize: '200% 100%' }}
          animate={{ backgroundPositionX: ['0%', '200%'] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        />

        {/* Label — hidden on very small screens */}
        <div className="hidden sm:flex items-center gap-2 shrink-0">
          <div className="w-[6px] h-[6px] rounded-full bg-[#c9a84c] ring-4 ring-[#c9a84c]/25 animate-pulse" />
          <div>
            <span className="font-inter font-semibold text-[12px] md:text-[13px] text-white">Early-Bird Registration</span>
            <span className="font-inter font-light text-[11px] md:text-[12px] text-white/60 ml-2 hidden md:inline">closes April 20</span>
          </div>
        </div>

        {/* Timer */}
        <div className="flex items-center gap-2 md:gap-4">
          <TimeUnit value={days}    label="Days"  compact />
          <span className="font-syne font-bold text-[18px] text-white/40 mb-4">:</span>
          <TimeUnit value={hours}   label="Hrs"   compact />
          <span className="font-syne font-bold text-[18px] text-white/40 mb-4">:</span>
          <TimeUnit value={minutes} label="Min"   compact />
          <span className="font-syne font-bold text-[18px] text-white/40 mb-4">:</span>
          <TimeUnit value={seconds} label="Sec"   compact />
        </div>

        {/* CTA */}
        <motion.a
          href="https://docs.google.com/forms/d/e/1FAIpQLSdhIlsF7XAuvD1tW1OS9gwYXLiPbXwNtth1hwLIlKGzHLScjw/viewform"
          target="_blank"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="shrink-0 px-4 md:px-5 py-2 bg-[#c9a84c] text-white font-inter font-semibold text-[12px] md:text-[13px] rounded-full hover-trigger transition-shadow"
        >
          <span className="hidden sm:inline">Secure Spot →</span>
          <span className="sm:hidden">Join →</span>
        </motion.a>

        {/* Dismiss */}
        <button
          onClick={() => setDismissed(true)}
          className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 w-[22px] h-[22px] rounded-full flex items-center justify-center bg-white/10 hover:bg-white/20 text-white/60 hover:text-white transition-colors text-[13px] font-inter hover-trigger"
          aria-label="Close"
        >
          ×
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
