import { motion } from 'framer-motion';
import { useState } from 'react';

const awardsData = [
  { title: "Best Delegate", desc: "Outstanding performance in committee sessions and diplomacy", rotate: -6, color: "#3b6fff", bg: "#3b6fff" },
  { title: "High Commendation", desc: "Exceptional contribution to debate and resolution building", rotate: -3, color: "#5b9aff", bg: "#5b9aff" },
  { title: "Verbal Mention", desc: "Notable participation and constructive engagement", rotate: 0, color: "#8ab4ff", bg: "#8ab4ff" },
  { title: "Best Position Paper", desc: "Most comprehensive and well-researched position paper", rotate: 3, color: "#c9a84c", bg: "#c9a84c" },
  { title: "Best Delegation", desc: "Highest combined performance across all delegates", rotate: 6, color: "#e2b83b", bg: "#e2b83b" },
];

export default function Scene8_Awards() {
  const [hoverIndex, setHoverIndex] = useState(null);

  const containerVariants = {
    hidden: { scale: 0.85, opacity: 0 },
    visible: { scale: 1, opacity: 1, transition: { type: "spring", stiffness: 60, damping: 20 } }
  };

  return (
    <section id="awards" className="relative w-full py-32 z-10 overflow-hidden stripe-bg">
      <div className="container mx-auto px-8 relative flex flex-col items-center">
        
        {/* Watermark Heading */}
        <div className="absolute top-0 center font-syne font-extrabold text-[96px] text-primary opacity-[0.04] select-none pointer-events-none tracking-tight">
          Recognition
        </div>

        <h2 className="font-syne font-bold text-[48px] text-primary text-center mb-[120px] relative z-10">
          Recognition
        </h2>

        <motion.div 
          className="relative w-full max-w-[1000px] h-[400px] flex justify-center items-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {awardsData.map((award, i) => {
            const isHovered = hoverIndex === i;
            // Fan out from center (index 2 is center)
            const xOffset = (i - 2) * 110;
            // Center is top z-index, edges are lower z-index
            const baseZIndex = 20 - Math.abs(i - 2) * 5;

            return (
              <motion.div
                key={i}
              className="absolute w-[220px] h-[340px] rounded-[24px] cursor-pointer overflow-hidden"
                style={{
                  zIndex: isHovered ? 50 : baseZIndex,
                  originY: 0.8,
                  background: 'rgba(255,255,255,0.72)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255,255,255,0.90)',
                  boxShadow: isHovered
                    ? `0 32px 80px rgba(${award.bg === '#c9a84c' || award.bg === '#e2b83b' ? '201,168,76' : '59,111,255'},0.30), 0 2px 0 rgba(255,255,255,1) inset`
                    : `0 ${8 + Math.abs(i-2)*4}px ${24 + Math.abs(i-2)*8}px rgba(30,50,100,0.10), 0 2px 0 rgba(255,255,255,0.95) inset`,
                }}
                initial={{ 
                  x: xOffset, 
                  y: Math.abs(i - 2) * 15, // push edges slightly down
                  rotate: award.rotate 
                }}
                animate={{ 
                  x: xOffset, 
                  y: isHovered ? -30 : Math.abs(i - 2) * 15,
                  rotate: isHovered ? 0 : award.rotate,
                  scale: isHovered ? 1.08 : 1
                }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                onMouseEnter={() => setHoverIndex(i)}
                onMouseLeave={() => setHoverIndex(null)}
              >
                {/* Colored Top Accent Zone */}
                <div 
                  className="w-full h-[80px] flex items-center justify-center px-4 text-center rounded-t-[24px]"
                  style={{ background: award.bg }}
                >
                  <h3 className="font-syne font-bold text-[15px] text-white leading-tight mt-2">
                    {award.title}
                  </h3>
                </div>

                {/* Content Area */}
                <div className="p-6 pt-6 flex flex-col items-center text-center relative h-[260px]" style={{ background: 'rgba(255,255,255,0.85)' }}>
                  <p className="font-inter font-light text-[13px] text-muted leading-relaxed">
                    {award.desc}
                  </p>
                  
                  {/* Yellow dot on hover - matches screenshot exactly */}
                  {isHovered && (
                    <motion.div 
                      key="dot"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="absolute bottom-6 w-[8px] h-[8px] rounded-full bg-[#c9a84c] ring-4 ring-[#c9a84c]/20"
                    />
                  )}
                </div>

              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
