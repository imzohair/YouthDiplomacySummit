import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const steps = [
  { title: "Registration Opens", date: "April 20", time: "10:00 AM", desc: "Global delegate applications go live." },
  { title: "Registration Closes", date: "April 27", time: "11:59 PM", desc: "Last chance to secure your delegation seat." },
  { title: "Delegate Briefing", date: "April 30", time: "06:00 PM", desc: "Virtual orientation on rules of procedure." },
  { title: "Committee Day 1", date: "May 2", time: "09:00 AM", desc: "Opening ceremony and first sessions." },
  { title: "Crisis Simulation", date: "May 2", time: "03:00 PM", desc: "Midnight crisis dropped into UNSC." },
  { title: "Awards & Closing", date: "May 2", time: "07:00 PM", desc: "Closing ceremony and award distribution." },
];


export default function Scene5_Timeline() {
  const containerRef = useRef(null);
  
  // Track vertical scroll over the tall container
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });
  
  // Transform vertical scroll to horizontal translation (-2400px approximation)
  const xTransform = useTransform(scrollYProgress, [0, 1], ["0%", "-70%"]); 

  return (
    <section id="agenda" ref={containerRef} className="relative w-full h-[300vh]">
      {/* Sticky wrapper */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden flex items-center stripe-bg">
        
        <div className="absolute top-[15%] left-8 font-syne font-extrabold text-[72px] text-primary opacity-[0.06] select-none pointer-events-none tracking-tight">
          Event Flow
        </div>

        {/* The scrolling track */}
        <motion.div style={{ x: xTransform }} className="flex items-center px-[20vw] relative h-[400px]">
          
          {/* Center Spine Base Line */}
          <div className="absolute top-1/2 left-0 w-[5000px] h-[2px] bg-accent/20 -translate-y-1/2"></div>
          
          {/* Progress fill spine */}
          <motion.div 
            className="absolute top-1/2 left-0 h-[2px] bg-gradient-to-r from-accent to-[#5b8aff] -translate-y-1/2 origin-left"
            style={{ width: "5000px", scaleX: scrollYProgress }}
          />

          {steps.map((step, i) => {
            const isTop = i % 2 === 0;
            return (
              <div key={i} className="relative w-[300px] flex-shrink-0 flex justify-center group">
                
                {/* STEM */}
                <div className={`absolute left-1/2 w-[1px] bg-accent/20 -translate-x-1/2 ${isTop ? 'bottom-1/2 h-[80px]' : 'top-1/2 h-[80px]'}`}></div>
                
                {/* BADGE ON SPINE */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                  <div className="w-[32px] h-[32px] rounded-full bg-accent text-white flex items-center justify-center font-inter font-bold text-[14px] shadow-[0_0_0_0_rgba(59,111,255,0.4)] transition-shadow duration-1000 group-hover:shadow-[0_0_0_12px_rgba(59,111,255,0)]">
                    {i + 1}
                  </div>
                </div>

                {/* GLASS PANEL */}
                <motion.div 
                  className={`absolute left-1/2 -translate-x-1/2 glass-panel w-[240px] p-5 hover-trigger transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105 hover:border-accent ${isTop ? 'bottom-[100px]' : 'top-[100px]'}`}
                >
                  <div className="font-inter font-semibold text-[11px] text-accent tracking-widest uppercase mb-2">
                    {step.date} · {step.time}
                  </div>
                  <h3 className="font-syne font-bold text-[18px] text-primary mb-2 transition-colors group-hover:text-accent">
                    {step.title}
                  </h3>
                  <p className="font-inter font-light text-[13px] text-muted leading-relaxed">
                    {step.desc}
                  </p>
                </motion.div>
                
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
