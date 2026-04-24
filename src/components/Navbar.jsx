import { motion, useScroll } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import NSSLogo from './NSSLogo';

const MagnetButton = ({ children, onClick }) => {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    setPos({ x: x * 0.38, y: y * 0.38 });
  };

  const handleMouseLeave = () => setPos({ x: 0, y: 0 });

  const handleClick = (e) => {
    // Ripple origin
    const btn = ref.current;
    const rect = btn.getBoundingClientRect();
    btn.style.setProperty('--x', `${e.clientX - rect.left}px`);
    btn.style.setProperty('--y', `${e.clientY - rect.top}px`);
    onClick?.();
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
      className="ripple-btn bg-gradient-to-r from-[#3b6fff] to-[#5b8aff] text-white rounded-full px-6 py-2.5 text-[13px] font-inter font-semibold hover-trigger pulse-glow select-none"
      style={{ letterSpacing: '0.02em' }}
    >
      {children}
    </motion.button>
  );
};

const links = ['Committees', 'Agenda', 'Countries', 'Team', 'Sponsors'];

export default function Navbar({ show }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  // Detect scroll for glow
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Active section via IntersectionObserver
  useEffect(() => {
    const ids = ['committees', 'agenda', 'countries', 'team', 'sponsors'];
    const observers = ids.map(id => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { threshold: 0.35 }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach(o => o?.disconnect());
  }, []);

  return (
    <motion.div
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: show ? 0 : -80, opacity: show ? 1 : 0 }}
      transition={{ type: 'spring', stiffness: 90, damping: 22 }}
      className="fixed top-0 left-0 right-0 z-[9000] flex justify-center pt-4 px-6 pointer-events-none"
    >
      <div className={`nav-pill pointer-events-auto w-full max-w-[1100px] px-6 py-3 ${scrolled ? 'scrolled' : ''}`}>
        <div className="grid grid-cols-3 items-center">

          {/* LEFT: Brand */}
          <div className="flex items-center gap-2.5">
            <NSSLogo size={44} />
            <div className="w-[1px] h-[20px] bg-black/10" />
            <span className="font-syne font-bold text-[14px] text-primary" style={{ letterSpacing: '0.03em' }}>YDS 2026</span>
            <span className="hidden lg:inline font-inter text-[11px] text-muted">· NSS MJCET</span>
          </div>

          {/* CENTER: Nav links */}
          <div className="hidden md:flex items-center justify-center gap-7">
            {links.map((link) => {
              const id = link.toLowerCase();
              const isActive = activeSection === id;
              return (
                <a
                  key={link}
                  href={`#${id}`}
                  className={`nav-link hover-trigger ${isActive ? 'active' : ''}`}
                >
                  {link}
                </a>
              );
            })}
          </div>

          {/* RIGHT: Register */}
          <div className="flex justify-end">
            <MagnetButton onClick={() => window.open('https://docs.google.com/forms/d/e/1FAIpQLSdhIlsF7XAuvD1tW1OS9gwYXLiPbXwNtth1hwLIlKGzHLScjw/viewform', '_blank')}>
              Register Now
            </MagnetButton>
          </div>

        </div>
      </div>
    </motion.div>
  );
}
