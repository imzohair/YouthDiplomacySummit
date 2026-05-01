import { motion, AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';
import NSSLogo from './NSSLogo';

export default function CommitteeDashboard({ open, onClose }) {
  // Prevent body scroll when open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    const container = document.getElementById('dashboard-scroll-container');
    if (el && container) {
      container.scrollTo({ top: el.offsetTop - 100, behavior: 'smooth' });
    }
  };

  if (!open) return null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="dashboard-scroll-container"
          data-lenis-prevent
          data-lenis-prevent-wheel
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[9999] overflow-y-auto overflow-x-hidden"
          style={{
            background: 'linear-gradient(170deg, #a8d8f0 0%, #b8dfff 8%, #c5e6ff 18%, #bddcf8 30%, #cce8ff 42%, #d4ecff 55%, #dff0ff 68%, #e8f5ff 82%, #f2faff 100%)',
            backgroundSize: '300% 300%',
            animation: 'bgShift 18s ease infinite'
          }}
        >
          {/* Background texture */}
          <div className="fixed inset-0 bg-lines pointer-events-none" />

          {/* Nav Header */}
          <div className="sticky top-0 w-full pt-4 md:pt-6 px-4 md:px-6 z-[10000] flex justify-center pointer-events-none">
            <div className="w-full max-w-[1400px] flex justify-between items-center relative pointer-events-auto">
              
              {/* LEFT: Brand */}
              <div className="flex items-center gap-3 glass-panel px-4 py-2 bg-white/40">
                <NSSLogo size={38} />
                <div className="flex flex-col">
                  <span className="font-inter font-bold text-[9px] tracking-[0.15em] text-[#e05050] uppercase leading-tight mb-0.5">National Service Scheme</span>
                  <span className="font-syne font-bold text-[16px] text-primary leading-none tracking-tight">MUN Conference Portal</span>
                </div>
              </div>

              {/* CENTER: Floating Nav Pill */}
              <div className="absolute left-1/2 -translate-x-1/2 hidden md:flex nav-pill px-6 py-2.5 items-center gap-6">
                <button onClick={() => scrollTo('dash-about')} className="nav-link hover-trigger font-medium">About</button>
                <button onClick={() => scrollTo('dash-committees')} className="nav-link hover-trigger font-medium">Committees</button>
                <button onClick={() => scrollTo('dash-schedule')} className="nav-link hover-trigger font-medium">Schedule</button>
              </div>
              
              {/* RIGHT: Close Button */}
              <button 
                onClick={onClose}
                className="w-12 h-12 rounded-full glass-panel flex items-center justify-center hover-trigger group"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-primary group-hover:text-[#3b6fff] transition-colors">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>

            </div>
          </div>

          <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 pb-24">
            
            {/* HERO SECTION */}
            <section className="pt-12 pb-24 md:pt-20 md:pb-32 flex flex-col md:flex-row items-center gap-12">
              <div className="flex-1 space-y-8 relative z-10">
                {/* Live Badge */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
                  <span className="font-inter font-semibold text-[11px] tracking-widest text-primary uppercase">
                    Live Streaming · UNGA & ECOSOC · Active
                  </span>
                </motion.div>

                <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="font-syne text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] text-[#0d1526]"
                >
                  Orchestrate the Future of <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3b6fff] to-[#5b8aff]">International Discourse</span>
                </motion.h1>

                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="font-inter text-[16px] md:text-[18px] text-muted max-w-lg leading-relaxed"
                >
                  Access the digital summit. Engage with global leaders, draft resolutions, and participate in the ongoing debates to shape tomorrow's policies.
                </motion.p>

                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="flex flex-wrap gap-4"
                >
                  <button className="ripple-btn hover-trigger px-6 py-3.5 bg-gradient-to-r from-[#3b6fff] to-[#5b8aff] text-white rounded-full font-inter font-semibold text-[14px] pulse-glow">
                    Enter Portal
                  </button>
                  <button className="hover-trigger px-6 py-3.5 glass-panel rounded-full font-inter font-medium text-[14px] text-muted">
                    About Event
                  </button>
                </motion.div>

                {/* Stats Chips */}
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="flex flex-wrap gap-4 pt-4"
                >
                  {[
                    { label: 'Committees', val: '4' },
                    { label: 'Nations', val: '120+' },
                    { label: 'Delegates', val: '400+' }
                  ].map((stat, i) => (
                    <div key={i} className="glass-panel px-4 py-2 flex items-center gap-2">
                      <span className="font-syne font-bold text-lg text-[#3b6fff]">{stat.val}</span>
                      <span className="font-inter text-xs text-muted font-medium uppercase tracking-wider">{stat.label}</span>
                    </div>
                  ))}
                </motion.div>
              </div>

              {/* Orbital Graphic */}
              <div className="flex-1 relative w-full aspect-square max-w-[500px] flex justify-center items-center">
                <div className="absolute inset-0 bg-gradient-to-b from-[#3b6fff]/10 to-transparent rounded-full blur-3xl float-a" />
                
                {/* Orbital rings */}
                <svg viewBox="0 0 400 400" className="w-full h-full absolute z-0 opacity-50 float-b" style={{ animation: 'spinSlow 40s linear infinite' }}>
                  <circle cx="200" cy="200" r="180" fill="none" stroke="#3b6fff" strokeWidth="1" strokeDasharray="4 8" />
                  <circle cx="200" cy="200" r="130" fill="none" stroke="#3b6fff" strokeWidth="0.5" />
                </svg>

                <div className="relative z-10 w-[240px] h-[240px] rounded-full glass-panel flex items-center justify-center float-c shadow-[0_0_80px_rgba(59,111,255,0.2)] overflow-hidden">
                  <img
                    src="/yds-logo-transparent.png"
                    alt="YDS Logo"
                    style={{
                      width: 180,
                      height: 180,
                      objectFit: 'contain',
                      userSelect: 'none',
                    }}
                    draggable={false}
                  />
                </div>

                {/* Floating Tags */}
                <motion.div 
                  animate={{ y: [0, -8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-[15%] -right-4 md:-right-12 glass-panel px-6 py-4 z-20"
                >
                  <div className="font-syne font-extrabold text-[24px] text-primary">120+ Nations</div>
                  <div className="font-inter text-[12px] text-muted">Global Participation</div>
                </motion.div>

                <motion.div 
                  animate={{ y: [0, -6, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute bottom-[20%] -left-4 md:-left-8 glass-panel px-6 py-4 z-20"
                  style={{ rotate: "-2deg" }}
                >
                  <div className="font-syne font-extrabold text-[24px] text-primary">4 Committees</div>
                  <div className="font-inter text-[12px] text-muted">Specialized Agendas</div>
                </motion.div>
              </div>
            </section>

            {/* ABOUT SECTION */}
            <section id="dash-about" className="py-20 relative">
              <div className="mb-12">
                <span className="font-inter font-bold text-[12px] text-[#3b6fff] tracking-[0.2em] uppercase mb-4 block">ABOUT THE CONFERENCE</span>
                <h2 className="font-syne text-4xl md:text-5xl font-bold text-primary max-w-2xl">
                  A modern stage for <span className="italic font-light text-[#3b6fff]">tomorrow's diplomats</span>
                </h2>
                <p className="mt-6 font-inter text-[16px] text-muted max-w-2xl leading-relaxed">
                  The Youth Diplomacy Summit brings together the brightest minds to tackle global challenges. 
                  Equipped with an immersive digital platform, delegates experience a new era of Model UN that transcends traditional boundaries.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { title: "Global Representation", desc: "Simulating real-world geopolitical dynamics with an expansive roster of nations." },
                  { title: "Rigorous Debate", desc: "Four distinct committees offering specialized agendas to challenge every delegate." },
                  { title: "Live Sessions", desc: "Real-time updates, crisis integrations, and live streaming of major proceedings." }
                ].map((feature, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ y: -5 }}
                    className="glass-panel p-8"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-[#3b6fff]/10 flex items-center justify-center mb-6">
                      <div className="w-4 h-4 rounded-full bg-[#3b6fff]" />
                    </div>
                    <h3 className="font-syne font-bold text-xl mb-3 text-primary">{feature.title}</h3>
                    <p className="font-inter text-sm text-muted leading-relaxed">{feature.desc}</p>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* COMMITTEES SECTION */}
            <section id="dash-committees" className="py-20">
              <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                  <span className="font-inter font-bold text-[12px] text-[#3b6fff] tracking-[0.2em] uppercase mb-4 block">THE COMMITTEES</span>
                  <h2 className="font-syne text-4xl md:text-5xl font-bold text-primary">
                    Four principal organs
                  </h2>
                </div>
                <button className="nav-pill px-6 py-3 font-inter font-semibold text-[13px] text-primary hover:text-[#3b6fff] transition-colors self-start md:self-auto hover-trigger">
                  View Background Guides
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { acronym: 'UNGA-DISEC', name: 'Disarmament & International Security', desc: 'Addressing global disarmament and the prevention of arms races.' },
                  { acronym: 'UNHRC', name: 'Human Rights Council', desc: 'Promoting and protecting human rights around the globe.' },
                  { acronym: 'ECOSOC', name: 'Economic & Social Council', desc: 'Advancing international economic and social cooperation.' },
                  { acronym: 'WHO', name: 'World Health Organization', desc: 'Directing and coordinating international health matters.' }
                ].map((com, i) => (
                  <motion.div 
                    key={i}
                    whileHover="hover"
                    className="deep-card p-8 group cursor-none hover-trigger relative overflow-hidden"
                  >
                    <div className="absolute -right-12 -top-12 w-48 h-48 bg-[#3b6fff]/5 rounded-full blur-2xl group-hover:bg-[#3b6fff]/10 transition-colors duration-500" />
                    
                    <div className="flex justify-between items-start mb-12 relative z-10">
                      <span className="inline-block px-3 py-1 rounded-full bg-white/60 font-inter font-bold text-[11px] text-[#3b6fff] tracking-wider uppercase border border-white/80">
                        {com.acronym}
                      </span>
                      
                      <motion.div 
                        onClick={() => {
                          const idMap = { 'UNGA-DISEC': 'unga', 'UNHRC': 'unhrc', 'ECOSOC': 'ecosoc', 'WHO': 'who' };
                          const id = idMap[com.acronym] || com.acronym.toLowerCase();
                          // Since we are inside the CommitteeDashboard overlay on the main site, 
                          // window.location.href will do a hard navigation to the router paths
                          window.location.href = `/committee/${id}/login`;
                        }}
                        variants={{ hover: { x: 5, backgroundColor: '#3b6fff', color: '#fff' } }}
                        className="w-10 h-10 rounded-full bg-white/60 flex items-center justify-center text-primary transition-colors duration-300 cursor-pointer"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="5" y1="12" x2="19" y2="12"></line>
                          <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                      </motion.div>
                    </div>

                    <div className="relative z-10">
                      <h3 className="font-syne font-bold text-2xl mb-2 text-primary">{com.name}</h3>
                      <p className="font-inter text-[15px] text-muted">{com.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* SCHEDULE SECTION */}
            <section id="dash-schedule" className="py-20">
              <div className="mb-12">
                <span className="font-inter font-bold text-[12px] text-[#3b6fff] tracking-[0.2em] uppercase mb-4 block">SCHEDULE PREVIEW</span>
                <h2 className="font-syne text-4xl md:text-5xl font-bold text-primary">
                  Three days of discourse
                </h2>
              </div>

              <div className="flex flex-col gap-4">
                {[
                  { day: 'Day 01', title: 'Opening Ceremony & Initial Sessions', time: '09:00 AM - 05:00 PM', desc: 'Inauguration, guest speaker addresses, and setting the agenda.' },
                  { day: 'Day 02', title: 'Committee Sessions & Crisis Updates', time: '09:30 AM - 06:00 PM', desc: 'Intensive debate, working paper drafting, and dynamic crisis drops.' },
                  { day: 'Day 03', title: 'Draft Resolutions & Awards', time: '10:00 AM - 04:30 PM', desc: 'Voting blocks, passing of resolutions, and the closing awards ceremony.' }
                ].map((day, i) => (
                  <div key={i} className="glass-panel p-6 flex flex-col md:flex-row md:items-center gap-6 group hover:bg-white/70 transition-colors cursor-none hover-trigger">
                    <div className="shrink-0 w-[100px]">
                      <span className="font-syne font-bold text-2xl text-[#3b6fff]">{day.day}</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-syne font-bold text-xl text-primary mb-1">{day.title}</h4>
                      <p className="font-inter text-sm text-muted">{day.desc}</p>
                    </div>
                    <div className="shrink-0 font-inter font-medium text-[13px] text-muted bg-white/50 px-4 py-2 rounded-full border border-white/60">
                      {day.time}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* FOOTER */}
            <footer className="mt-20 pt-10 border-t border-white/40 flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="flex items-center gap-3">
                <NSSLogo size={24} />
                <span className="font-syne font-bold text-[13px] text-primary">Youth Diplomacy Summit 2026</span>
              </div>
              <div className="flex gap-6 hover-trigger">
                <a href="#" className="font-inter text-[13px] text-muted hover:text-[#3b6fff] transition-colors">Contact</a>
                <a href="#" className="font-inter text-[13px] text-muted hover:text-[#3b6fff] transition-colors">Privacy</a>
                <a href="#" className="font-inter text-[13px] text-muted hover:text-[#3b6fff] transition-colors">Terms</a>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                <span className="font-inter text-[11px] font-medium text-muted uppercase tracking-wider">System Operational</span>
              </div>
            </footer>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
