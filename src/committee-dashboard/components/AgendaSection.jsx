import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';

export default function AgendaSection({ content, committee }) {
  const day1Sessions = content?.agendaByDay?.day1 || [];
  const day2Sessions = content?.agendaByDay?.day2 || [];

  const DaySection = ({ title, dayLabel, sessions, accent }) => (
    <div>
      <h2 className="font-syne font-bold text-2xl mb-6 text-slate-900 border-b-2 border-[#3b6fe8] pb-2 inline-block">
        {title}
      </h2>

      {sessions.length === 0 ? (
        <div className="text-slate-500 text-sm italic mb-8">No sessions published yet for {title}.</div>
      ) : (
        <div className="space-y-5">
          {sessions.map((session, index) => (
            <motion.div
              key={`${dayLabel}-${index}-${session.sessionName}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-slate-900 rounded-3xl p-8 shadow-xl relative overflow-hidden"
            >
              <div className={`absolute top-0 right-0 w-64 h-64 ${accent} rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none`} />

              <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="px-3 py-1 bg-[#3b6fe8]/20 border border-[#3b6fe8]/30 text-[#6b9ff5] rounded-full font-inter font-bold text-[10px] tracking-wider uppercase">
                      {committee}
                    </span>
                    <span className="px-3 py-1 bg-white/10 text-white rounded-full font-inter font-semibold text-[10px] tracking-wider uppercase flex items-center gap-1.5">
                      <Calendar size={12} />
                      {dayLabel} — Session {index + 1}
                    </span>
                  </div>

                  <div>
                    <div className="text-slate-400 font-syne font-bold tracking-widest text-sm mb-2">{session.sessionName}</div>
                    <h3 className="font-syne font-bold text-3xl md:text-4xl text-white leading-tight">
                      {session.topic}
                    </h3>
                  </div>

                  <div className="inline-flex items-center gap-2 mt-4">
                    <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse" />
                    <span className="font-inter text-sm text-slate-300">Theme: <span className="text-[#6b9ff5] font-medium">{session.theme}</span></span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <section id="agenda" className="scroll-mt-32">
      <div className="space-y-10">
        <DaySection
          title="DAY 1 AGENDA"
          dayLabel="DAY 1"
          sessions={day1Sessions}
          accent="bg-[#3b6fe8]/20"
        />
        <DaySection
          title="DAY 2 AGENDA"
          dayLabel="DAY 2"
          sessions={day2Sessions}
          accent="bg-[#10b981]/20"
        />
      </div>
    </section>
  );
}
