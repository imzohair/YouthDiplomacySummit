import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';
import { subscribeToScoreboard } from '../../firebase/db';

const flagByNation = {
  India: '🇮🇳',
  China: '🇨🇳',
  'United States': '🇺🇸',
  Germany: '🇩🇪',
  France: '🇫🇷',
  Japan: '🇯🇵',
  Canada: '🇨🇦',
  'United Kingdom': '🇬🇧',
  Italy: '🇮🇹',
  Russia: '🇷🇺',
  Australia: '🇦🇺',
  Brazil: '🇧🇷',
  Spain: '🇪🇸',
  Mexico: '🇲🇽',
  'South Korea': '🇰🇷',
  'Saudi Arabia': '🇸🇦',
  Indonesia: '🇮🇩',
  Netherlands: '🇳🇱',
  Turkey: '🇹🇷',
  Poland: '🇵🇱'
};

const scoreColor = (score) => {
  if (score >= 80) return '#22c55e';
  if (score >= 60) return '#3b6fe8';
  if (score >= 40) return '#f59e0b';
  return '#ef4444';
};

const toDisplayTime = (value) => {
  if (!value) return '--';
  if (typeof value?.toDate === 'function') {
    return value.toDate().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '--';
  return date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
};

export default function ScoreboardSection({ committee, session }) {
  const [scoreboard, setScoreboard] = useState(null);
  const myRowRef = useRef(null);

  useEffect(() => subscribeToScoreboard(committee, setScoreboard), [committee]);

  const rows = useMemo(() => {
    const scores = scoreboard?.scores || {};
    return Object.entries(scores)
      .map(([nation, data]) => ({
        nation,
        flag: flagByNation[nation] || '',
        score: Number(data?.score || 0),
        badge: data?.badge || ''
      }))
      .sort((a, b) => b.score - a.score || a.nation.localeCompare(b.nation))
      .map((item, idx) => ({ ...item, rank: idx + 1 }));
  }, [scoreboard]);

  const top3 = rows.slice(0, 3);
  const maxScore = Math.max(100, ...rows.map((r) => r.score));

  useEffect(() => {
    if (!scoreboard?.visible) return;
    const mine = rows.find((r) => r.nation === session.nation);
    if (mine && myRowRef.current) {
      myRowRef.current.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }
  }, [rows, session.nation, scoreboard?.visible]);

  return (
    <section id="scoreboard" className="scroll-mt-32">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="bg-white rounded-3xl p-8 shadow-[0_4px_24px_rgba(59,111,232,0.10)] border border-[#e2ecf7]"
      >
        <div className="mb-6">
          <h2 className="font-syne font-bold text-2xl text-slate-900">🏆 COMMITTEE SCOREBOARD</h2>
          <p className="font-inter text-[#3b6fe8] text-sm mt-1">{committee} Committee — Session Performance</p>
          <div className="mt-3 flex items-center gap-4 text-xs font-inter text-slate-500">
            <span className="inline-flex items-center gap-2 text-[#22c55e] font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#22c55e] animate-pulse" />
              LIVE
            </span>
            <span>Last updated: {toDisplayTime(scoreboard?.lastUpdated)}</span>
          </div>
        </div>

        {!scoreboard?.visible ? (
          <div className="rounded-3xl border-2 border-dashed border-[#3b6fe8]/35 bg-[#f8fbff] p-10 text-center">
            <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-4 animate-pulse">
              <Lock size={30} />
            </div>
            <div className="font-syne font-bold text-xl text-slate-900 mb-2">🔒 SCOREBOARD LOCKED</div>
            <p className="font-inter text-slate-600">Results will be revealed by the Committee Chair at the conclusion of deliberations.</p>
            <p className="font-inter text-slate-500 mt-2">Deliberate wisely. Every word counts.</p>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[top3[1], top3[0], top3[2]].filter(Boolean).map((entry, idx) => {
                const medal = idx === 1 ? '🥇' : idx === 0 ? '🥈' : '🥉';
                const bg =
                  idx === 1 ? 'from-[#F5C518] to-[#E8A800]' :
                  idx === 0 ? 'from-[#C0C0C0] to-[#A8A8A8]' : 'from-[#CD7F32] to-[#B8722D]';
                const isMine = entry.nation === session.nation;
                return (
                  <motion.div
                    key={entry.nation}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.08, duration: 0.3 }}
                    className={`rounded-2xl border p-4 bg-gradient-to-b ${bg} text-white ${isMine ? 'ring-2 ring-[#3b6fe8] shadow-[0_0_0_4px_rgba(59,111,232,0.2)]' : ''}`}
                  >
                    <div className="text-2xl">{medal} {idx === 1 ? '👑' : ''}</div>
                    <div className="font-syne font-bold text-lg mt-1">{entry.flag} {entry.nation}</div>
                    <div className="font-inter text-sm mt-1">Score: <span className="font-bold">{entry.score}</span></div>
                    <div className="font-inter text-xs mt-1">{entry.rank}{entry.rank === 1 ? 'st' : entry.rank === 2 ? 'nd' : 'rd'} Place</div>
                  </motion.div>
                );
              })}
            </div>

            <div className="overflow-x-auto rounded-2xl border border-[#e2ecf7]">
              <table className="min-w-[760px] w-full">
                <thead className="bg-slate-50">
                  <tr className="text-left text-xs uppercase tracking-wider text-slate-500">
                    <th className="px-4 py-3 font-bold">#</th>
                    <th className="px-4 py-3 font-bold">Nation</th>
                    <th className="px-4 py-3 font-bold text-center">Flag</th>
                    <th className="px-4 py-3 font-bold text-center">Score</th>
                    <th className="px-4 py-3 font-bold">Badge</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, idx) => {
                    const isMine = row.nation === session.nation;
                    const medal = row.rank === 1 ? '🥇' : row.rank === 2 ? '🥈' : row.rank === 3 ? '🥉' : row.rank;
                    return (
                      <tr
                        key={row.nation}
                        ref={isMine ? myRowRef : null}
                        className={`border-t border-[#e2ecf7] ${idx % 2 ? 'bg-[#f8fafc]' : 'bg-white'} hover:bg-blue-50 ${
                          isMine ? 'bg-[linear-gradient(135deg,#FFF9C4,#FFF3A3)] border-l-4 border-l-[#3b6fe8] animate-pulse' : ''
                        }`}
                      >
                        <td className="px-4 py-3 font-semibold text-slate-700">{medal}</td>
                        <td className="px-4 py-3 font-semibold text-slate-900">
                          {isMine && <span className="mr-2 inline-block px-2 py-0.5 rounded-full bg-[#3b6fe8] text-white text-[10px]">YOU →</span>}
                          {row.nation}
                        </td>
                        <td className="px-4 py-3 text-center text-lg">{row.flag}</td>
                        <td className="px-4 py-3 text-center font-bold text-lg" style={{ color: scoreColor(row.score) }}>{row.score}</td>
                        <td className="px-4 py-3">
                          {row.badge ? <span className="inline-block px-2.5 py-1 rounded-full bg-blue-100 text-[#3b6fe8] text-xs font-semibold">{row.badge}</span> : ''}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="space-y-2">
              {rows.map((row) => (
                <div key={`bar-${row.nation}`} className="flex items-center gap-3 text-sm">
                  <div className="w-44 shrink-0 text-slate-700">{row.nation} <span className="ml-1">{row.flag}</span></div>
                  <div className="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(row.score / maxScore) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                      className="h-full"
                      style={{ backgroundColor: scoreColor(row.score) }}
                    />
                  </div>
                  <div className="w-10 text-right font-bold" style={{ color: scoreColor(row.score) }}>{row.score}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </section>
  );
}

