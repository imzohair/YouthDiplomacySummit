import { useState, useEffect } from 'react';
import { subscribeToVotes } from '../../firebase/db';

const committees = ['WHO', 'UNHRC', 'UNGA', 'ECOSOC'];

function CommitteeMonitor({ committee }) {
  const [votes, setVotes] = useState({});

  useEffect(() => {
    return subscribeToVotes(committee, setVotes);
  }, [committee]);

  const voteList = Object.values(votes || {});
  const agree = voteList.filter(v => v.vote === 'agree').length;
  const disagree = voteList.filter(v => v.vote === 'disagree').length;
  const neutral = voteList.filter(v => v.vote === 'neutral').length;
  const total = agree + disagree + neutral;

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6">
      <div className="flex justify-between items-center mb-6 border-b border-slate-700 pb-4">
        <h3 className="font-syne font-bold text-xl text-white">{committee}</h3>
        <div className="text-xs font-inter font-medium text-slate-400">Total: {total}/20</div>
      </div>

      <div className="space-y-4 mb-6">
        <div>
          <div className="flex justify-between text-xs font-bold mb-1"><span className="text-[#10b981]">AGREE</span> <span className="text-slate-300">{agree}</span></div>
          <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden"><div className="h-full bg-[#10b981]" style={{ width: `${total ? (agree/total)*100 : 0}%` }} /></div>
        </div>
        <div>
          <div className="flex justify-between text-xs font-bold mb-1"><span className="text-[#ef4444]">DISAGREE</span> <span className="text-slate-300">{disagree}</span></div>
          <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden"><div className="h-full bg-[#ef4444]" style={{ width: `${total ? (disagree/total)*100 : 0}%` }} /></div>
        </div>
        <div>
          <div className="flex justify-between text-xs font-bold mb-1"><span className="text-slate-400">NEUTRAL</span> <span className="text-slate-300">{neutral}</span></div>
          <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden"><div className="h-full bg-slate-500" style={{ width: `${total ? (neutral/total)*100 : 0}%` }} /></div>
        </div>
      </div>

      <div className="max-h-32 overflow-y-auto pr-2 custom-scrollbar text-xs">
        {Object.entries(votes || {}).map(([nation, data]) => (
          <div key={nation} className="flex justify-between py-1 border-b border-slate-700/50">
            <span className="text-slate-300">{data.flagEmoji} {nation}</span>
            {data.vote === 'agree' && <span className="text-[#10b981] font-bold">AGREE</span>}
            {data.vote === 'disagree' && <span className="text-[#ef4444] font-bold">DISAGREE</span>}
            {data.vote === 'neutral' && <span className="text-slate-400 font-bold">NEUTRAL</span>}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function LiveMonitor() {
  return (
    <div className="h-full flex flex-col">
      <div className="mb-8 flex items-center gap-3">
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
        </span>
        <h2 className="text-2xl font-syne font-bold text-white">Live System Monitor</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1">
        {committees.map(c => <CommitteeMonitor key={c} committee={c} />)}
      </div>
    </div>
  );
}
