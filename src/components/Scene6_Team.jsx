import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const team = [
  { id: 1, name: 'Ayesha Khan', role: 'Secretary General', dept: 'Secretariat', top: '15%', left: '20%' },
  { id: 2, name: 'Rahul Sharma', role: 'Director General', dept: 'Secretariat', top: '25%', left: '45%' },
  { id: 3, name: 'Zoya Ahmed', role: 'USG Delegate Affairs', dept: 'Delegate Affairs', top: '50%', left: '15%' },
  { id: 4, name: 'Omar Syed', role: 'USG Operations', dept: 'Logistics', top: '65%', left: '35%' },
  { id: 5, name: 'Fatima Ali', role: 'USG Public Relations', dept: 'Media', top: '45%', left: '65%' },
  { id: 6, name: 'Karan Singh', role: 'Head of Tech', dept: 'IT', top: '20%', left: '75%' },
  { id: 7, name: 'Sara Malik', role: 'Head of Finance', dept: 'Finance', top: '80%', left: '55%' },
  { id: 8, name: 'Bilal Hassan', role: 'USG Committees', dept: 'Secretariat', top: '75%', left: '25%' }
];

export default function Scene6_Team() {
  const [hoveredNode, setHoveredNode] = useState(null);

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('');
  };

  return (
    <section id="team" className="relative w-full py-24 z-10 overflow-hidden min-h-[800px] hatch-bg">
      <div className="container mx-auto px-8 relative h-full">
        
        {/* Watermark Heading */}
        <div className="absolute top-0 left-8 font-syne font-extrabold text-[72px] text-primary opacity-[0.06] select-none pointer-events-none tracking-tight">
          The Organizers
        </div>
        
        <h2 className="font-syne font-bold text-[36px] text-primary relative z-10 mb-12 pt-8">
          The Organizers
        </h2>

        <div className="relative w-full h-[600px] flex md:block flex-wrap gap-6 md:gap-0 mt-[20px]">
          {team.map((member) => (
            <motion.div
              key={member.id}
              className="md:absolute flex flex-col items-center hover-trigger"
              style={{
                left: member.left,
                top: member.top,
                zIndex: hoveredNode === member.id ? 50 : 10
              }}
              onMouseEnter={() => setHoveredNode(member.id)}
              onMouseLeave={() => setHoveredNode(null)}
            >
              {/* Avatar circle */}
              <div className={`w-[80px] h-[80px] rounded-full flex items-center justify-center relative overflow-visible cursor-pointer transition-all duration-300 ${hoveredNode === member.id ? 'bg-[#f1f4ff] shadow-[0_8px_32px_rgba(59,111,255,0.2)]' : 'bg-[#f1f4ff] shadow-sm'}`}>
                <span className="font-syne font-bold text-[20px] text-[#3b6fff] tracking-wider">
                  {getInitials(member.name)}
                </span>
                
                {/* Yellow dot on hover */}
                <AnimatePresence>
                  {hoveredNode === member.id && (
                    <motion.div 
                      key="dot"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      className="absolute bottom-[8px] w-[6px] h-[6px] rounded-full bg-[#c9a84c]"
                    />
                  )}
                </AnimatePresence>
              </div>

              {/* Expansion Detail Panel */}
              <AnimatePresence>
                {hoveredNode === member.id && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute top-[90px] left-1/2 -translate-x-1/2 bg-white rounded-[16px] shadow-[0_12px_40px_rgba(59,111,255,0.12)] border border-[#e8eaf2] p-5 min-w-[180px] flex flex-col items-start pointer-events-none z-50 whitespace-nowrap"
                    transition={{ type: "spring", stiffness: 150, damping: 15 }}
                  >
                    <div className="font-syne font-bold text-[14px] text-primary">{member.name}</div>
                    <div className="font-inter font-light text-[12px] text-muted mb-3 mt-1">{member.role}</div>
                    <div className="inline-block px-3 py-[4px] bg-[#3fd5a3]/20 text-[#2db587] font-inter font-medium text-[10px] rounded-full">
                      {member.dept}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
