import { motion } from 'framer-motion';
import { useState } from 'react';

const awardsData = [
  {
    title: "High Commendation",
    icon: "🥈",
    desc: "Exceptional contribution to debate and resolution building — remarkable public speaking and collaborative skills.",
    rotate: -5,
    bg: "#3b6fff",
    gradient: "linear-gradient(135deg, #667eea 0%, #3b6fff 100%)",
  },
  {
    title: "Best Delegate",
    icon: "🥇",
    desc: "Outstanding performance in committee sessions — exemplary diplomacy, research, and leadership throughout the conference.",
    rotate: 0,
    bg: "#c9a84c",
    gradient: "linear-gradient(135deg, #f6d365 0%, #c9a84c 100%)",
  },
  {
    title: "Special Mention",
    icon: "🥉",
    desc: "Notable participation and constructive engagement — unique perspectives to critical discussions.",
    rotate: 5,
    bg: "#8b5cf6",
    gradient: "linear-gradient(135deg, #a78bfa 0%, #8b5cf6 100%)",
  },
];

export default function Scene8_Awards() {
  const [hoverIndex, setHoverIndex] = useState(null);

  return (
    <section id="awards" className="relative w-full py-16 md:py-32 z-10 overflow-hidden stripe-bg">
      <div className="container mx-auto px-5 md:px-8 relative flex flex-col items-center">
        <div className="absolute top-0 center font-syne font-extrabold text-[48px] md:text-[96px] text-primary opacity-[0.04] select-none pointer-events-none tracking-tight">
          Recognition
        </div>
        <h2 className="font-syne font-bold text-[32px] md:text-[48px] text-primary text-center mb-10 md:mb-[100px] relative z-10">
          Recognition
        </h2>

        {/* DESKTOP VIEW: Fan layout */}
        <motion.div
          className="hidden md:flex relative w-full max-w-[900px] h-[380px] justify-center items-center"
          initial={{ scale: 0.85, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: "spring", stiffness: 60, damping: 20 }}
        >
          {awardsData.map((award, i) => {
            const isHovered = hoverIndex === i;
            const xOffset = (i - 1) * 140;
            const baseZIndex = 20 - Math.abs(i - 1) * 5;
            return (
              <motion.div
                key={i}
                className="absolute w-[230px] h-[340px] rounded-[24px] cursor-pointer overflow-hidden"
                style={{
                  zIndex: isHovered ? 50 : baseZIndex,
                  originY: 0.85,
                  background: 'rgba(255,255,255,0.75)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255,255,255,0.90)',
                  boxShadow: isHovered
                    ? `0 32px 80px ${award.bg}55, 0 2px 0 rgba(255,255,255,1) inset`
                    : `0 ${8 + Math.abs(i-1)*6}px ${24 + Math.abs(i-1)*10}px rgba(30,50,100,0.10), 0 2px 0 rgba(255,255,255,0.95) inset`,
                }}
                initial={{ x: xOffset, y: Math.abs(i-1)*18, rotate: award.rotate }}
                animate={{ x: xOffset, y: isHovered ? -30 : Math.abs(i-1)*18, rotate: isHovered ? 0 : award.rotate, scale: isHovered ? 1.08 : 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                onMouseEnter={() => setHoverIndex(i)}
                onMouseLeave={() => setHoverIndex(null)}
              >
                <div className="w-full h-[90px] flex flex-col items-center justify-center px-4 text-center rounded-t-[24px]" style={{ background: award.gradient }}>
                  <span className="text-[28px] mb-1">{award.icon}</span>
                  <h3 className="font-syne font-bold text-[14px] text-white leading-tight">{award.title}</h3>
                </div>
                <div className="p-6 pt-5 flex flex-col items-center text-center relative h-[250px]" style={{ background: 'rgba(255,255,255,0.88)' }}>
                  <p className="font-inter font-light text-[12px] text-muted leading-relaxed">{award.desc}</p>
                  {isHovered && (
                    <motion.div
                      key="dot"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="absolute bottom-6 w-[8px] h-[8px] rounded-full ring-4"
                      style={{ background: award.bg }}
                    />
                  )}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* MOBILE VIEW: Stacked Cards */}
        <div className="md:hidden flex flex-col gap-4 w-full relative z-20">
          {[...awardsData].reverse().map((award, i) => (
            <motion.div
              key={award.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-[20px] overflow-hidden shadow-lg w-full"
              style={{
                background: 'rgba(255,255,255,0.82)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255,255,255,0.90)',
              }}
            >
              {/* Top bar */}
              <div className="w-full py-4 px-5 flex items-center gap-3" style={{ background: award.gradient }}>
                <span className="text-[28px]">{award.icon}</span>
                <h3 className="font-syne font-bold text-[16px] text-white">{award.title}</h3>
              </div>
              {/* Body */}
              <div className="px-5 py-4" style={{ background: 'rgba(255,255,255,0.90)' }}>
                <p className="font-inter font-light text-[13px] text-muted leading-relaxed">{award.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
