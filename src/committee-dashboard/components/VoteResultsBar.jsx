import { motion } from 'framer-motion';

export default function VoteResultsBar({ votes, totalNations = 20, committee }) {
  const voteList = Object.values(votes || {});
  
  const agreeCount = voteList.filter(v => v.vote === 'agree').length;
  const disagreeCount = voteList.filter(v => v.vote === 'disagree').length;
  const neutralCount = voteList.filter(v => v.vote === 'neutral').length;
  const votedCount = agreeCount + disagreeCount + neutralCount;
  const notVotedCount = totalNations - votedCount;

  const agreePct = totalNations ? (agreeCount / totalNations) * 100 : 0;
  const disagreePct = totalNations ? (disagreeCount / totalNations) * 100 : 0;
  const neutralPct = totalNations ? (neutralCount / totalNations) * 100 : 0;
  const notVotedPct = totalNations ? (notVotedCount / totalNations) * 100 : 0;

  // Find majority
  let majorityStr = "PENDING";
  if (agreeCount > disagreeCount && agreeCount > neutralCount) majorityStr = "LEADING: AGREE";
  else if (disagreeCount > agreeCount && disagreeCount > neutralCount) majorityStr = "LEADING: DISAGREE";
  else if (neutralCount > agreeCount && neutralCount > disagreeCount) majorityStr = "LEADING: NEUTRAL";
  else if (votedCount > 0) majorityStr = "TIE";

  return (
    <div className="w-full bg-white rounded-3xl p-6 md:p-8 shadow-[0_4px_24px_rgba(59,111,232,0.10)] border border-[#e2ecf7]">
      <div className="flex justify-between items-center mb-6 border-b border-slate-100 pb-4">
        <div>
          <h3 className="font-syne font-bold text-lg text-slate-900 flex items-center gap-2">
            📊 LIVE VOTE TRACKER
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10b981] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#10b981]"></span>
            </span>
          </h3>
          <p className="font-inter text-xs text-slate-500 mt-1">Real-time updates for {committee}</p>
        </div>
        <div className="bg-[#f1f5f9] px-3 py-1 rounded-full font-inter font-bold text-[11px] text-slate-600 tracking-wider">
          {majorityStr}
        </div>
      </div>

      <div className="space-y-5">
        {/* AGREE */}
        <div>
          <div className="flex justify-between text-xs font-inter font-bold mb-1.5">
            <span className="text-[#10b981]">AGREE</span>
            <span className="text-slate-600">{agreeCount} votes ({Math.round(agreePct)}%)</span>
          </div>
          <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-[#10b981] rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${agreePct}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
          </div>
        </div>

        {/* DISAGREE */}
        <div>
          <div className="flex justify-between text-xs font-inter font-bold mb-1.5">
            <span className="text-[#ef4444]">DISAGREE</span>
            <span className="text-slate-600">{disagreeCount} votes ({Math.round(disagreePct)}%)</span>
          </div>
          <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-[#ef4444] rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${disagreePct}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
          </div>
        </div>

        {/* NEUTRAL */}
        <div>
          <div className="flex justify-between text-xs font-inter font-bold mb-1.5">
            <span className="text-slate-500">NEUTRAL</span>
            <span className="text-slate-600">{neutralCount} votes ({Math.round(neutralPct)}%)</span>
          </div>
          <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-slate-400 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${neutralPct}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
          </div>
        </div>

        {/* NOT VOTED */}
        <div>
          <div className="flex justify-between text-xs font-inter font-bold mb-1.5">
            <span className="text-slate-400">AWAITING VOTE</span>
            <span className="text-slate-400">{notVotedCount} delegates</span>
          </div>
          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-slate-300 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${notVotedPct}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
          </div>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-slate-100 flex justify-between items-center">
        <span className="font-inter font-medium text-xs text-slate-500">Total Responses</span>
        <span className="font-syne font-bold text-sm text-slate-900">{votedCount} / {totalNations}</span>
      </div>
      
      {/* Nation Breakdown Table */}
      <div className="mt-6">
        <div className="max-h-64 overflow-y-auto pr-2 custom-scrollbar">
          <table className="w-full text-left font-inter text-[13px]">
            <thead className="sticky top-0 bg-white shadow-[0_4px_4px_-4px_rgba(0,0,0,0.05)]">
              <tr>
                <th className="py-2 font-semibold text-slate-500 pb-2 border-b border-slate-100">Nation</th>
                <th className="py-2 font-semibold text-slate-500 pb-2 border-b border-slate-100">Vote</th>
                <th className="py-2 font-semibold text-slate-500 pb-2 border-b border-slate-100 text-right">Time</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(votes || {}).map(([nation, data], i) => (
                <tr key={nation} className={`border-b border-slate-50 ${i % 2 === 0 ? 'bg-slate-50/50' : ''}`}>
                  <td className="py-2.5 flex items-center gap-2 font-medium text-slate-900">
                    <span className="text-lg">{data.flagEmoji}</span>
                    {nation}
                  </td>
                  <td className="py-2.5">
                    {data.vote === 'agree' && <span className="inline-flex items-center gap-1 text-[#10b981] font-bold text-[11px] uppercase bg-green-50 px-2 py-0.5 rounded"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg> Agree</span>}
                    {data.vote === 'disagree' && <span className="inline-flex items-center gap-1 text-[#ef4444] font-bold text-[11px] uppercase bg-red-50 px-2 py-0.5 rounded"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg> Disagree</span>}
                    {data.vote === 'neutral' && <span className="inline-flex items-center gap-1 text-slate-500 font-bold text-[11px] uppercase bg-slate-100 px-2 py-0.5 rounded"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line></svg> Neutral</span>}
                  </td>
                  <td className="py-2.5 text-right text-xs text-slate-400">
                    {data.timestamp ? new Date(data.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : '—'}
                  </td>
                </tr>
              ))}
              {/* Optional: Show pending nations if needed. For now, showing voted ones is fine. */}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
