import { motion, AnimatePresence, useScroll } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import NSSLogo from './NSSLogo';

const REG_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSdhIlsF7XAuvD1tW1OS9gwYXLiPbXwNtth1hwLIlKGzHLScjw/viewform';
const links = ['Committees', 'Agenda', 'Countries', 'Team', 'Sponsors'];

export default function Navbar({ show, onOpenDashboard }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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

  // Close menu on scroll
  useEffect(() => {
    if (menuOpen) {
      const close = () => setMenuOpen(false);
      window.addEventListener('scroll', close, { passive: true, once: true });
      return () => window.removeEventListener('scroll', close);
    }
  }, [menuOpen]);

  return (
    <>
      <motion.div
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: show ? 0 : -80, opacity: show ? 1 : 0 }}
        transition={{ type: 'spring', stiffness: 90, damping: 22 }}
        className="fixed top-0 left-0 right-0 z-[9000] flex justify-center pt-3 px-4 md:pt-4 md:px-6 pointer-events-none"
      >
        <div className={`nav-pill pointer-events-auto w-full max-w-[1100px] px-4 md:px-6 py-2.5 md:py-3 ${scrolled ? 'scrolled' : ''}`}>
          <div className="flex items-center justify-between">

            {/* LEFT: Brand */}
            <div className="flex items-center gap-2">
              <NSSLogo size={38} />
              <div className="w-[1px] h-[18px] bg-black/10" />
              <span className="font-syne font-bold text-[13px] md:text-[14px] text-primary" style={{ letterSpacing: '0.03em' }}>YDS 2026</span>
              <span className="hidden lg:inline font-inter text-[11px] text-muted">· NSS MJCET</span>
            </div>

            {/* CENTER: Nav links — desktop only */}
            <div className="hidden md:flex items-center justify-center gap-5 lg:gap-7">
              {links.map((link) => {
                const id = link.toLowerCase();
                return (
                  <a
                    key={link}
                    href={`#${id}`}
                    className={`nav-link hover-trigger ${activeSection === id ? 'active' : ''}`}
                  >
                    {link}
                  </a>
                );
              })}
              <button
                onClick={onOpenDashboard}
                className="nav-link hover-trigger font-semibold"
              >
                Committee Dashboard
              </button>
            </div>

            {/* RIGHT: Register (desktop) + Hamburger (mobile) */}
            <div className="flex items-center gap-3">
              <motion.button
                onClick={() => window.open(REG_URL, '_blank')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="hidden md:block ripple-btn bg-gradient-to-r from-[#3b6fff] to-[#5b8aff] text-white rounded-full px-5 py-2.5 text-[13px] font-inter font-semibold hover-trigger pulse-glow select-none"
              >
                Register Now
              </motion.button>

              {/* Hamburger — mobile/tablet */}
              <button
                onClick={() => setMenuOpen(o => !o)}
                className="md:hidden flex flex-col justify-center items-center w-9 h-9 rounded-full bg-white/60 hover:bg-white/80 transition-colors gap-[5px] hover-trigger"
                aria-label="Toggle menu"
              >
                <motion.span
                  animate={menuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                  className="block w-5 h-[1.5px] bg-primary rounded-full origin-center"
                />
                <motion.span
                  animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                  className="block w-5 h-[1.5px] bg-primary rounded-full"
                />
                <motion.span
                  animate={menuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                  className="block w-5 h-[1.5px] bg-primary rounded-full origin-center"
                />
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed top-[68px] left-4 right-4 z-[8998] md:hidden rounded-[24px] overflow-hidden"
            style={{
              background: 'rgba(255,255,255,0.92)',
              backdropFilter: 'blur(32px)',
              border: '1px solid rgba(255,255,255,0.95)',
              boxShadow: '0 20px 60px rgba(59,111,255,0.15)',
            }}
          >
            <div className="flex flex-col p-4 gap-1">
              {links.map((link, i) => (
                <motion.a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className={`px-4 py-3 rounded-[14px] font-inter font-medium text-[15px] transition-colors ${
                    activeSection === link.toLowerCase()
                      ? 'text-[#3b6fff] bg-[#3b6fff]/08'
                      : 'text-primary hover:bg-black/04'
                  }`}
                >
                  {link}
                </motion.a>
              ))}
              <motion.button
                onClick={() => { setMenuOpen(false); onOpenDashboard(); }}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: links.length * 0.05 }}
                className="px-4 py-3 text-left rounded-[14px] font-inter font-semibold text-[15px] text-primary hover:bg-black/04 transition-colors"
              >
                Committee Dashboard
              </motion.button>
              <div className="h-[1px] bg-black/06 mx-2 my-2" />
              <motion.a
                href={REG_URL}
                target="_blank"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: links.length * 0.05 }}
                className="mx-2 mb-1 py-3 bg-gradient-to-r from-[#3b6fff] to-[#5b8aff] text-white rounded-full font-inter font-semibold text-[15px] text-center"
                onClick={() => setMenuOpen(false)}
              >
                Register Now →
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Backdrop */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[8997] md:hidden"
            onClick={() => setMenuOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
