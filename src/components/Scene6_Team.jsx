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

const deptColors = {
  'Secretariat':      '#3b6fff',
  'Delegate Affairs': '#8b5cf6',
  'Logistics':        '#06b6d4',
  'Media':            '#f59e0b',
  'IT':               '#10b981',
  'Finance':          '#c9a84c',
};

export default function Scene6_Team() {
  const [hoveredNode, setHoveredNode] = useState(null);

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('');
  };

  return (
    <section id="team" className="relative w-full py-16 md:py-24 z-10 overflow-hidden min-h-[800px] hatch-bg">
      <div className="container mx-auto px-5 md:px-8 relative h-full">
        
        {/* Watermark Heading */}
        <div className="absolute top-0 left-5 md:left-8 font-syne font-extrabold text-[48px] md:text-[72px] text-primary opacity-[0.06] select-none pointer-events-none tracking-tight">
          The Organizers
        </div>
        
        <div className="pt-6 md:pt-8 mb-8 md:mb-12">
          <h2 className="font-syne font-bold text-[28px] md:text-[36px] text-primary relative z-10">
            The Organizers
          </h2>
          <p className="font-inter text-[13px] text-muted md:hidden mt-1">The team behind YDS 2026</p>
        </div>

        {/* DESKTOP VIEW: Scattered Absolute Avatars */}
        <div className="hidden md:block relative w-full h-[600px] mt-[20px]">
          {team.map((member) => (
            <motion.div
              key={member.id}
              className="absolute flex flex-col items-center hover-trigger"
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

        {/* MOBILE VIEW: Grid Layout */}
        <div className="md:hidden grid grid-cols-2 sm:grid-cols-3 gap-4">
          {team.map((member, i) => {
            const color = deptColors[member.dept] || '#3b6fff';
            return (
              <motion.div
                key={member.id}
                className="flex flex-col items-center text-center relative group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: i * 0.07, duration: 0.5, ease: 'easeOut' }}
              >
                {/* Card */}
                <div className="w-full glass-panel p-4 flex flex-col items-center gap-3">
                  {/* Avatar */}
                  <div
                    className="w-[56px] h-[56px] rounded-full flex items-center justify-center"
                    style={{ background: color + '18', border: `2px solid ${color}33` }}
                  >
                    <span className="font-syne font-bold text-[18px]" style={{ color }}>
                      {getInitials(member.name)}
                    </span>
                  </div>

                  {/* Info */}
                  <div>
                    <div className="font-syne font-bold text-[13px] text-primary">{member.name}</div>
                    <div className="font-inter font-light text-[11px] text-muted mt-0.5">{member.role}</div>
                  </div>

                  {/* Dept badge */}
                  <span
                    className="inline-block px-2.5 py-0.5 rounded-full font-inter font-medium text-[10px]"
                    style={{ background: color + '18', color, border: `1px solid ${color}33` }}
                  >
                    {member.dept}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
