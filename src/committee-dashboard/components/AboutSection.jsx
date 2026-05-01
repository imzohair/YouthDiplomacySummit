import { motion } from 'framer-motion';
import { Target, Globe, Scale } from 'lucide-react';

export default function AboutSection({ content, committee }) {
  return (
    <section id="about" className="scroll-mt-32">
      <div className="bg-white rounded-3xl p-8 md:p-12 shadow-[0_4px_24px_rgba(59,111,232,0.10)] border border-[#e2ecf7] relative overflow-hidden flex flex-col md:flex-row gap-12 items-center">
        
        {/* Acronym Watermark */}
        <div className="absolute -left-12 -bottom-12 font-syne font-black text-[180px] text-[#3b6fe8]/5 select-none pointer-events-none">
          {committee}
        </div>

        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex-1 relative z-10"
        >
          <span className="font-inter font-bold text-[12px] text-[#3b6fe8] tracking-[0.2em] uppercase mb-4 block">
            ABOUT {committee}
          </span>
          <h2 className="font-syne text-3xl md:text-4xl font-bold text-slate-900 mb-6">
            Your mandate as a delegate
          </h2>
          <p className="font-inter text-[15px] md:text-[16px] text-slate-600 leading-relaxed">
            {content.about}
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex-1 grid grid-cols-1 gap-4 relative z-10 w-full"
        >
          <div className="bg-[#f8fafc] p-4 rounded-2xl flex items-start gap-4">
            <div className="p-3 bg-blue-100 text-blue-600 rounded-xl"><Globe size={20} /></div>
            <div>
              <h4 className="font-syne font-bold text-slate-900 mb-1">Global Scale</h4>
              <p className="text-xs text-slate-500">Address issues impacting the international community.</p>
            </div>
          </div>
          <div className="bg-[#f8fafc] p-4 rounded-2xl flex items-start gap-4">
            <div className="p-3 bg-purple-100 text-purple-600 rounded-xl"><Scale size={20} /></div>
            <div>
              <h4 className="font-syne font-bold text-slate-900 mb-1">Policy Frameworks</h4>
              <p className="text-xs text-slate-500">Draft robust resolutions to ensure compliance.</p>
            </div>
          </div>
          <div className="bg-[#f8fafc] p-4 rounded-2xl flex items-start gap-4">
            <div className="p-3 bg-green-100 text-green-600 rounded-xl"><Target size={20} /></div>
            <div>
              <h4 className="font-syne font-bold text-slate-900 mb-1">Strategic Goals</h4>
              <p className="text-xs text-slate-500">Align national interests with collective objectives.</p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
