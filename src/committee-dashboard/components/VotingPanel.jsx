import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Check, X, Minus } from 'lucide-react';
import { subscribeToVotingStatus, subscribeToVotes, submitVote } from '../../firebase/db';
import VoteResultsBar from './VoteResultsBar';

export default function VotingPanel({ session, committee, content }) {
  const [votingStatus, setVotingStatus] = useState({ locked: true, agenda: '' });
  const [votes, setVotes] = useState({});
  const [hasVoted, setHasVoted] = useState(false);
  const [myVote, setMyVote] = useState(null);

  useEffect(() => {
    const unsubStatus = subscribeToVotingStatus(committee, setVotingStatus);
    const unsubVotes = subscribeToVotes(committee, (data) => {
      setVotes(data);
      if (data[session.nation]) {
        setHasVoted(true);
        setMyVote(data[session.nation].vote);
      } else {
        // Reset if admin resets votes
        setHasVoted(false);
        setMyVote(null);
      }
    });

    return () => {
      unsubStatus();
      unsubVotes();
    };
  }, [committee, session.nation]);

  const handleVote = async (voteType) => {
    if (hasVoted) return;
    try {
      await submitVote(committee, session.nation, {
        vote: voteType,
        timestamp: new Date().toISOString(),
        nation: session.nation,
        flagEmoji: session.flagEmoji
      });
      setHasVoted(true);
      setMyVote(voteType);
    } catch (err) {
      console.error("Failed to submit vote:", err);
    }
  };

  const fallbackAgendaTopic =
    content?.agendaByDay?.day1?.[0]?.topic ||
    content?.agendaTopic ||
    '';

  return (
    <section id="voting" className="scroll-mt-32">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        
        {/* Voting Action Panel */}
        <div className="bg-white rounded-3xl p-8 shadow-[0_4px_24px_rgba(59,111,232,0.10)] border border-[#e2ecf7] relative overflow-hidden h-full flex flex-col justify-center min-h-[400px]">
          
          <AnimatePresence mode="wait">
            {votingStatus.locked ? (
              <motion.div 
                key="locked"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="flex flex-col items-center text-center justify-center h-full"
              >
                <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mb-6">
                  <Lock size={32} />
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-red-600 font-inter font-bold text-[11px] tracking-widest uppercase mb-4">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                  Voting Panel Locked
                </div>
                <h3 className="font-syne font-bold text-2xl text-slate-900 mb-2">The Chair has not yet opened the floor for voting.</h3>
                <p className="font-inter text-slate-500 max-w-sm">Please await instructions from your committee chair. Real-time voting will be unlocked during active sessions.</p>
              </motion.div>
            ) : (
              <motion.div
                key="unlocked"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="flex flex-col h-full justify-between"
              >
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-50 text-green-600 font-inter font-bold text-[11px] tracking-widest uppercase mb-6">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    Floor is Open
                  </div>
                  
                  <div className="font-inter font-bold text-[12px] text-slate-500 uppercase tracking-widest mb-2">VOTING ON:</div>
                  <h3 className="font-syne font-bold text-3xl text-slate-900 leading-tight mb-8">
                    {votingStatus.agenda || fallbackAgendaTopic}
                  </h3>

                  <div className="font-inter text-[14px] text-slate-600 mb-4 bg-blue-50 p-3 rounded-xl border border-blue-100">
                    Cast your vote as the delegate of <strong>{session.flagEmoji} {session.nation}</strong>
                  </div>
                </div>

                <div className="space-y-4 mt-8">
                  <button 
                    onClick={() => handleVote('agree')}
                    disabled={hasVoted}
                    className={`w-full py-4 rounded-xl flex items-center justify-between px-6 font-syne font-bold text-lg transition-all ${
                      hasVoted 
                        ? (myVote === 'agree' ? 'bg-[#10b981] text-white shadow-lg ring-4 ring-green-500/20' : 'bg-slate-100 text-slate-400 opacity-50')
                        : 'bg-white border-2 border-slate-200 text-slate-700 hover:border-[#10b981] hover:bg-green-50 hover:text-[#10b981]'
                    }`}
                  >
                    <span className="flex items-center gap-3"><Check size={20} /> AGREE</span>
                    {hasVoted && myVote === 'agree' && <span className="font-inter text-xs tracking-wider uppercase opacity-80">Recorded ✓</span>}
                  </button>

                  <button 
                    onClick={() => handleVote('disagree')}
                    disabled={hasVoted}
                    className={`w-full py-4 rounded-xl flex items-center justify-between px-6 font-syne font-bold text-lg transition-all ${
                      hasVoted 
                        ? (myVote === 'disagree' ? 'bg-[#ef4444] text-white shadow-lg ring-4 ring-red-500/20' : 'bg-slate-100 text-slate-400 opacity-50')
                        : 'bg-white border-2 border-slate-200 text-slate-700 hover:border-[#ef4444] hover:bg-red-50 hover:text-[#ef4444]'
                    }`}
                  >
                    <span className="flex items-center gap-3"><X size={20} /> DISAGREE</span>
                    {hasVoted && myVote === 'disagree' && <span className="font-inter text-xs tracking-wider uppercase opacity-80">Recorded ✓</span>}
                  </button>

                  <button 
                    onClick={() => handleVote('neutral')}
                    disabled={hasVoted}
                    className={`w-full py-4 rounded-xl flex items-center justify-between px-6 font-syne font-bold text-lg transition-all ${
                      hasVoted 
                        ? (myVote === 'neutral' ? 'bg-slate-600 text-white shadow-lg ring-4 ring-slate-500/20' : 'bg-slate-100 text-slate-400 opacity-50')
                        : 'bg-white border-2 border-slate-200 text-slate-700 hover:border-slate-400 hover:bg-slate-50 hover:text-slate-600'
                    }`}
                  >
                    <span className="flex items-center gap-3"><Minus size={20} /> NEUTRAL</span>
                    {hasVoted && myVote === 'neutral' && <span className="font-inter text-xs tracking-wider uppercase opacity-80">Recorded ✓</span>}
                  </button>
                </div>

              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Live Vote Results */}
        <VoteResultsBar votes={votes} totalNations={20} committee={committee} />

      </div>
    </section>
  );
}
