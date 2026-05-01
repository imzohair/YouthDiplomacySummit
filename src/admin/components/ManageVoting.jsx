import { useState, useEffect } from 'react';
import { subscribeToVotingStatus, updateVotingStatus, updateVotingConfig, resetVotes } from '../../firebase/db';
import { Lock, Unlock, RotateCcw } from 'lucide-react';

const committees = ['WHO', 'UNHRC', 'UNGA', 'ECOSOC'];

function CommitteeRow({ committee }) {
  const [status, setStatus] = useState({ locked: true, agenda: '' });
  const [isSaving, setIsSaving] = useState(false);
  const [isSavingQuestion, setIsSavingQuestion] = useState(false);
  const [questionDraft, setQuestionDraft] = useState('');

  useEffect(() => {
    return subscribeToVotingStatus(committee, setStatus);
  }, [committee]);

  useEffect(() => {
    setQuestionDraft(status.agenda || '');
  }, [status.agenda]);

  const toggleLock = async () => {
    if (isSaving) return;
    setIsSaving(true);
    try {
      await updateVotingStatus(committee, !status.locked);
    } catch (error) {
      console.error(`Failed to update voting status for ${committee}:`, error);
      alert(`Could not update ${committee} voting status. Please try again.`);
    } finally {
      setIsSaving(false);
    }
  };

  const saveVotingQuestion = async () => {
    if (isSavingQuestion) return;
    setIsSavingQuestion(true);
    try {
      await updateVotingConfig(committee, { agenda: questionDraft.trim() });
    } catch (error) {
      console.error(`Failed to update voting question for ${committee}:`, error);
      alert(`Could not update ${committee} voting question. Please try again.`);
    } finally {
      setIsSavingQuestion(false);
    }
  };

  const handleReset = () => {
    if (confirm(`Are you sure you want to completely RESET all votes for ${committee}? This action cannot be undone.`)) {
      resetVotes(committee);
    }
  };

  return (
    <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-6">
      <div className="flex items-center gap-6">
        <div className="w-20 font-syne font-bold text-xl text-white">{committee}</div>
        <div className="hidden md:block w-px h-8 bg-slate-700"></div>
        <div className="w-full max-w-md">
          <div className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-1">Voting Question</div>
          <div className="flex items-center gap-2">
            <input
              value={questionDraft}
              onChange={(e) => setQuestionDraft(e.target.value)}
              placeholder="Enter voting question for this committee"
              className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
            />
            <button
              onClick={saveVotingQuestion}
              disabled={isSavingQuestion}
              className="px-3 py-2 rounded-lg text-xs font-semibold bg-slate-700 hover:bg-slate-600 text-white disabled:opacity-60 whitespace-nowrap"
            >
              {isSavingQuestion ? 'Saving...' : 'Save'}
            </button>
          </div>
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <div className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-wider flex items-center gap-2 ${
          status.locked ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 'bg-green-500/10 text-green-400 border border-green-500/20'
        }`}>
          {status.locked ? <><span className="w-2 h-2 bg-red-500 rounded-full"/> LOCKED</> : <><span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"/> OPEN</>}
        </div>

        <button 
          onClick={toggleLock}
          disabled={isSaving}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
            status.locked 
              ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg' 
              : 'bg-slate-700 hover:bg-slate-600 text-white'
          } ${isSaving ? 'opacity-70 cursor-not-allowed' : ''}`}
        >
          {status.locked ? <Unlock size={16} /> : <Lock size={16} />}
          {isSaving ? 'Saving...' : status.locked ? 'Unlock Now' : 'Lock Now'}
        </button>

        <button 
          onClick={handleReset}
          className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
          title="Reset all votes"
        >
          <RotateCcw size={18} />
        </button>
      </div>
    </div>
  );
}

export default function ManageVoting() {
  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-syne font-bold text-white mb-2">Manage Voting Access</h2>
        <p className="text-slate-400 text-sm">Unlock the voting panels when the Chair opens the floor for voting. Reset votes to start a new round.</p>
      </div>

      <div className="space-y-4">
        {committees.map(c => (
          <CommitteeRow key={c} committee={c} />
        ))}
      </div>
    </div>
  );
}
