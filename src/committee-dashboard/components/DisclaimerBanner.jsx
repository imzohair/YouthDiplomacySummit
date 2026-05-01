import { motion } from 'framer-motion';

export default function DisclaimerBanner({ session }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-slate-900 border border-[#bfa15f] rounded-2xl p-6 md:p-8 relative overflow-hidden shadow-2xl"
    >
      <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-[#bfa15f] to-[#e6d088]" />
      
      <div className="flex items-start gap-4">
        <div className="p-3 bg-[#bfa15f]/20 rounded-xl text-[#e6d088] shrink-0">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
            <line x1="16" y1="13" x2="8" y2="13"></line>
            <line x1="16" y1="17" x2="8" y2="17"></line>
            <polyline points="10 9 9 9 8 9"></polyline>
          </svg>
        </div>
        
        <div>
          <h3 className="font-syne font-bold text-white text-lg mb-2">
            NOTICE TO DELEGATE OF {session.flagEmoji} {session.nation.toUpperCase()}
          </h3>
          <p className="font-inter text-[15px] text-slate-300 leading-relaxed max-w-4xl">
            The comprehensive scoreboard reflecting debate performance, voting records, and diplomatic conduct 
            will be officially unveiled at the conclusion of the Youth Diplomacy Summit 2026. Deliberate wisely.
          </p>
        </div>
      </div>
    </motion.div>
  );
}
