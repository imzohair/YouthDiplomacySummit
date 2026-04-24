import { motion } from 'framer-motion';

export default function Scene7_Sponsors() {
  
  const goldLogos = ['Acme Corp', 'Stark Ind', 'Wayne Ent'];
  const silverLogos = ['Aperture', 'Cyberdyne', 'InGen', 'Buy n Large'];
  const bronzeLogos = ['Tyrell', 'Weyland', 'Soylent', 'OCP', 'LexCorp'];

  return (
    <section id="sponsors" className="relative w-full py-32 z-10 overflow-hidden bg-background">
      <div className="container mx-auto px-8 relative">
        <h2 className="font-syne font-bold text-[36px] text-primary text-center mb-[100px] relative z-20">
          Partners
        </h2>

        {/* Desktop Orbital System */}
        <div className="hidden md:flex relative w-full h-[900px] items-center justify-center">
          
          {/* Bronze Orbit */}
          <div className="absolute w-[800px] h-[800px] rounded-full border border-[#96a0b4]/10">
            <motion.div 
              className="w-full h-full relative"
              animate={{ rotate: 360 }}
              transition={{ duration: 64, repeat: Infinity, ease: "linear" }}
            >
              {bronzeLogos.map((logo, i) => {
                const angle = (i / bronzeLogos.length) * Math.PI * 2;
                const x = Math.cos(angle) * 400;
                const y = Math.sin(angle) * 400;
                return (
                  <div key={i} className="absolute left-[50%] top-[50%] group" style={{ transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))` }}>
                    <div className="glass-panel w-[60px] h-[60px] flex items-center justify-center rounded-[12px] group-hover:scale-110 transition-transform cursor-pointer bg-white/40">
                      <span className="font-syne font-bold text-[10px] text-muted text-center leading-tight [transform:rotate(-var(--motion-rotate))]">{logo}</span>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* Silver Orbit */}
          <div className="absolute w-[620px] h-[620px] rounded-full border border-[#96a0b4]/20">
            <motion.div 
              className="w-full h-full relative"
              animate={{ rotate: -360 }}
              transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
            >
              {silverLogos.map((logo, i) => {
                const angle = (i / silverLogos.length) * Math.PI * 2;
                const x = Math.cos(angle) * 310;
                const y = Math.sin(angle) * 310;
                return (
                  <div key={i} className="absolute left-[50%] top-[50%] group" style={{ transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))` }}>
                    <div className="glass-panel w-[80px] h-[80px] flex items-center justify-center rounded-[14px] group-hover:scale-110 transition-transform cursor-pointer">
                      <span className="font-syne font-bold text-[12px] text-primary text-center leading-tight [transform:rotate(-var(--motion-rotate))]">{logo}</span>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* Gold Orbit */}
          <div className="absolute w-[400px] h-[400px]">
            {/* SVG dashed ring */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              <circle cx="200" cy="200" r="199" fill="none" stroke="rgba(201,168,76,0.25)" strokeWidth="2" strokeDasharray="8 8" />
            </svg>
            <motion.div 
              className="w-full h-full relative"
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            >
              {goldLogos.map((logo, i) => {
                const angle = (i / goldLogos.length) * Math.PI * 2;
                const x = Math.cos(angle) * 200;
                const y = Math.sin(angle) * 200;
                return (
                  <div key={i} className="absolute left-[50%] top-[50%] group hover-trigger" style={{ transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))` }}>
                    <div className="bg-[#fff8eb]/80 backdrop-blur-[16px] border border-[#c9a84c]/30 rounded-[16px] w-[140px] h-[80px] flex items-center justify-center cursor-pointer transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_24px_rgba(201,168,76,0.25)]">
                      <span className="font-syne font-extrabold text-[16px] text-gold text-center [transform:rotate(-var(--motion-rotate))]">{logo}</span>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* Center Hub — bare YDS logo, no background */}
          <img
            src="/yds-logo-transparent.png"
            alt="YDS"
            className="absolute z-10"
            style={{ width: 150, height: 150, objectFit: 'contain' }}
            draggable={false}
          />

        </div>

        {/* Mobile / Tablet: stacked tier rows */}
        <div className="md:hidden flex flex-col gap-10">
          {[
            { label: 'Gold Tier', logos: goldLogos, color: '#c9a84c', size: 'large' },
            { label: 'Silver Tier', logos: silverLogos, color: '#96a0b4', size: 'medium' },
            { label: 'Bronze Tier', logos: bronzeLogos, color: '#a87c60', size: 'small' },
          ].map((tier) => (
            <div key={tier.label} className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="h-[1px] flex-1 rounded-full" style={{ background: tier.color + '40' }} />
                <span className="font-inter text-[11px] uppercase tracking-[0.2em] font-semibold" style={{ color: tier.color }}>{tier.label}</span>
                <div className="h-[1px] flex-1 rounded-full" style={{ background: tier.color + '40' }} />
              </div>
              <div className="flex flex-wrap justify-center gap-3">
                {tier.logos.map((logo) => (
                  <motion.div
                    key={logo}
                    whileTap={{ scale: 0.96 }}
                    className="glass-panel px-5 py-3 rounded-[14px] flex items-center justify-center"
                    style={{
                      minWidth: tier.size === 'large' ? '140px' : tier.size === 'medium' ? '110px' : '90px',
                      borderColor: tier.color + '33',
                      background: tier.color === '#c9a84c' ? 'rgba(255,248,235,0.80)' : 'rgba(255,255,255,0.55)',
                    }}
                  >
                    <span className="font-syne font-bold text-[13px] text-center" style={{ color: tier.color === '#c9a84c' ? '#c9a84c' : '#2d3e62' }}>
                      {logo}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
