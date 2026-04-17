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

        {/* Mobile Row Fallback */}
        <div className="md:hidden flex flex-col gap-12">
           <div className="flex flex-col items-center gap-4">
             <div className="font-inter text-gold uppercase tracking-[0.2em] text-[12px]">Gold Tier</div>
             <div className="flex flex-wrap justify-center gap-4">
                {goldLogos.map(l => (
                  <div key={l} className="bg-[#fff8eb]/80 backdrop-blur-[16px] border border-[#c9a84c]/30 rounded-[16px] px-6 py-4"><span className="font-syne font-bold text-gold">{l}</span></div>
                ))}
             </div>
           </div>
           {/* Silver and Bronze rows omitted for brevity on mobile fallback */}
        </div>
      </div>
    </section>
  );
}
