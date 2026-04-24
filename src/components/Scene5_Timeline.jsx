import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

// Day 1: May 1 | Day 2: May 2
const steps = [
  // Day 1
  { day: 'Day 1', title: "Registration Opens",   date: "April 20", time: "10:00 AM", desc: "Global delegate applications go live.", color: "#3b6fff" },
  { day: 'Day 1', title: "Registration Closes",  date: "April 27", time: "11:59 PM", desc: "Last chance to secure your delegation seat.", color: "#3b6fff" },
  { day: 'Day 1', title: "Delegate Briefing",    date: "April 30", time: "06:00 PM", desc: "Virtual orientation on rules of procedure.", color: "#3b6fff" },
  { day: 'Day 1', title: "Opening Ceremony",     date: "May 1",    time: "09:00 AM", desc: "Welcome address and inaugural session of YDS MUN.", color: "#3b6fff", dayMarker: true },
  { day: 'Day 1', title: "Committee Sessions",   date: "May 1",    time: "11:00 AM", desc: "Debate begins across all four committees.", color: "#3b6fff" },
  // Day 2
  { day: 'Day 2', title: "Resolution Drafting",  date: "May 2",    time: "09:00 AM", desc: "Delegates draft and negotiate resolution papers.", color: "#8b5cf6", dayMarker: true },
  { day: 'Day 2', title: "Voting Procedure",     date: "May 2",    time: "12:00 PM", desc: "Formal voting on resolutions and amendments.", color: "#8b5cf6" },
  { day: 'Day 2', title: "Closing Ceremony & Awards", date: "May 2", time: "04:00 PM", desc: "Final ceremony and distribution of Best Delegate, High Commendation & Special Mention.", color: "#c9a84c" },
];

export default function Scene5_Timeline() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });
  const xTransform = useTransform(scrollYProgress, [0, 1], ["0%", "-72%"]);

  return (
    <>
      {/* MOBILE VIEW: Vertical List */}
      <section id="agenda" className="md:hidden w-full py-16 stripe-bg">
        <div className="container mx-auto px-5 relative z-10">
          <h2 className="font-syne font-bold text-[28px] text-primary mb-2">Event Flow</h2>
          <p className="font-inter text-[13px] text-muted mb-10">2-day conference · May 1 & 2, 2026</p>
          
          <div className="relative pl-8">
            {/* Vertical line */}
            <div className="absolute left-3 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#3b6fff] via-[#8b5cf6] to-[#c9a84c] rounded-full opacity-30" />

            {steps.map((step, i) => (
              <div key={i} className="relative mb-6 last:mb-0">
                {/* Day marker badge */}
                {step.dayMarker && (
                  <div className="mb-3 -ml-8 pl-8">
                    <span
                      className="inline-block px-3 py-1 rounded-full font-syne font-bold text-[10px] tracking-widest uppercase text-white"
                      style={{ background: step.color }}
                    >
                      {step.day} · {step.date}
                    </span>
                  </div>
                )}

                {/* Dot */}
                <div
                  className="absolute -left-5 top-2 w-[10px] h-[10px] rounded-full border-2 border-white"
                  style={{ background: step.color, boxShadow: `0 0 8px ${step.color}66` }}
                />

                {/* Card */}
                <div className="glass-panel p-4">
                  <div className="font-inter font-semibold text-[10px] tracking-widest uppercase mb-1.5" style={{ color: step.color }}>
                    {step.date} · {step.time}
                  </div>
                  <h3 className="font-syne font-bold text-[15px] text-primary mb-1">{step.title}</h3>
                  <p className="font-inter font-light text-[12px] text-muted leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DESKTOP VIEW: Horizontal scroll */}
      <section id="agenda-desktop" ref={containerRef} className="hidden md:block relative w-full h-[350vh]">
        {/* Sticky wrapper */}
        <div className="sticky top-0 left-0 w-full h-screen overflow-hidden flex items-center stripe-bg">

          <div className="absolute top-[15%] left-8 font-syne font-extrabold text-[72px] text-primary opacity-[0.06] select-none pointer-events-none tracking-tight">
            Event Flow
          </div>

          {/* The scrolling track */}
          <motion.div style={{ x: xTransform }} className="flex items-center px-[20vw] relative h-[460px]">

            {/* Center Spine Base Line */}
            <div className="absolute top-1/2 left-0 w-[6000px] h-[2px] bg-accent/20 -translate-y-1/2" />

            {/* Progress fill spine */}
            <motion.div
              className="absolute top-1/2 left-0 h-[2px] bg-gradient-to-r from-accent to-[#5b8aff] -translate-y-1/2 origin-left"
              style={{ width: "6000px", scaleX: scrollYProgress }}
            />

            {steps.map((step, i) => {
              const isTop = i % 2 === 0;
              return (
                <div key={i} className="relative w-[300px] flex-shrink-0 flex justify-center group">

                  {/* Day marker divider */}
                  {step.dayMarker && (
                    <div className={`absolute left-1/2 -translate-x-1/2 ${isTop ? 'bottom-[50%]' : 'top-[50%]'} z-20`}
                      style={{ [isTop ? 'marginBottom' : 'marginTop']: '110px' }}>
                      <div
                        className="px-3 py-1 rounded-full font-syne font-bold text-[11px] tracking-widest uppercase text-white"
                        style={{ background: step.color, boxShadow: `0 0 12px ${step.color}66` }}
                      >
                        {step.day} · {step.date}
                      </div>
                    </div>
                  )}

                  {/* STEM */}
                  <div className={`absolute left-1/2 w-[1px] -translate-x-1/2 ${isTop ? 'bottom-1/2 h-[80px]' : 'top-1/2 h-[80px]'}`}
                    style={{ background: `${step.color}40` }} />

                  {/* BADGE ON SPINE */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                    <div
                      className="w-[32px] h-[32px] rounded-full text-white flex items-center justify-center font-inter font-bold text-[13px] shadow-[0_0_0_0_rgba(59,111,255,0.4)] transition-shadow duration-1000 group-hover:shadow-[0_0_0_12px_rgba(59,111,255,0)]"
                      style={{ background: step.color }}
                    >
                      {i + 1}
                    </div>
                  </div>

                  {/* GLASS PANEL */}
                  <motion.div
                    className={`absolute left-1/2 -translate-x-1/2 glass-panel w-[240px] p-5 hover-trigger transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105 ${isTop ? 'bottom-[100px]' : 'top-[100px]'}`}
                    style={{ borderTop: `2px solid ${step.color}55` }}
                  >
                    <div className="font-inter font-semibold text-[11px] tracking-widest uppercase mb-2" style={{ color: step.color }}>
                      {step.date} · {step.time}
                    </div>
                    <h3 className="font-syne font-bold text-[17px] text-primary mb-2 transition-colors group-hover:text-accent">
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
    </>
  );
}
