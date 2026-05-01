import { useState, useEffect } from 'react';
import { getCommitteeContent, updateCommitteeContent } from '../../firebase/db';
import { Save, Plus, Trash2 } from 'lucide-react';

const emptySession = (label = 'SESSION') => ({
  sessionName: label,
  topic: '',
  theme: ''
});

export default function ManageAgenda() {
  const [committee, setCommittee] = useState('WHO');
  const [content, setContent] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getCommitteeContent(committee).then(setContent);
  }, [committee]);

  const updateSession = (dayKey, index, field, value) => {
    setContent((prev) => {
      const nextDays = { ...prev.agendaByDay };
      const nextSessions = [...nextDays[dayKey]];
      nextSessions[index] = { ...nextSessions[index], [field]: value };
      nextDays[dayKey] = nextSessions;
      return { ...prev, agendaByDay: nextDays };
    });
  };

  const addSession = (dayKey) => {
    setContent((prev) => {
      const count = prev.agendaByDay[dayKey].length + 1;
      return {
        ...prev,
        agendaByDay: {
          ...prev.agendaByDay,
          [dayKey]: [...prev.agendaByDay[dayKey], emptySession(`SESSION ${count}`)]
        }
      };
    });
  };

  const removeSession = (dayKey, index) => {
    setContent((prev) => {
      const sessions = prev.agendaByDay[dayKey];
      if (sessions.length <= 1 && dayKey === 'day1') return prev;
      return {
        ...prev,
        agendaByDay: {
          ...prev.agendaByDay,
          [dayKey]: sessions.filter((_, i) => i !== index)
        }
      };
    });
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateCommitteeContent(committee, content);
      alert(`Agenda for ${committee} saved successfully!`);
    } catch (error) {
      console.error('Failed to update agenda content:', error);
      alert(`Failed to save agenda for ${committee}. Please try again.`);
    } finally {
      setSaving(false);
    }
  };

  if (!content) return null;

  return (
    <div>
      <div className="mb-8 flex flex-col md:flex-row justify-between md:items-end gap-4">
        <div>
          <h2 className="text-2xl font-syne font-bold text-white mb-2">Manage Agenda</h2>
          <p className="text-slate-400 text-sm">Edit all agenda items per committee, split by Day 1 and Day 2 sessions.</p>
        </div>
        <select 
          value={committee} 
          onChange={e => setCommittee(e.target.value)}
          className="bg-slate-800 border border-slate-700 text-white rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500"
        >
          <option value="WHO">WHO</option>
          <option value="UNHRC">UNHRC</option>
          <option value="UNGA">UNGA</option>
          <option value="ECOSOC">ECOSOC</option>
        </select>
      </div>

      <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6">
        <div className="space-y-8">
          {[
            { key: 'day1', title: 'Day 1 Sessions' },
            { key: 'day2', title: 'Day 2 Sessions' }
          ].map((day) => (
            <div key={day.key} className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300">{day.title}</h3>
                <button
                  onClick={() => addSession(day.key)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-700 hover:bg-slate-600 text-white"
                >
                  <Plus size={14} /> Add Session
                </button>
              </div>

              {content.agendaByDay[day.key].length === 0 ? (
                <div className="text-xs text-slate-500">No sessions yet.</div>
              ) : (
                <div className="space-y-4">
                  {content.agendaByDay[day.key].map((session, index) => (
                    <div key={`${day.key}-${index}`} className="bg-slate-900/70 border border-slate-700 rounded-xl p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Session #{index + 1}</div>
                        <button
                          onClick={() => removeSession(day.key, index)}
                          className="p-1.5 rounded text-slate-400 hover:text-red-400 hover:bg-red-500/10"
                          title="Remove session"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Session Name</label>
                        <input
                          type="text"
                          value={session.sessionName}
                          onChange={(e) => updateSession(day.key, index, 'sessionName', e.target.value)}
                          className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg px-3 py-2.5 focus:outline-none focus:border-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Agenda Topic / Heading</label>
                        <input
                          type="text"
                          value={session.topic}
                          onChange={(e) => updateSession(day.key, index, 'topic', e.target.value)}
                          className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg px-3 py-2.5 focus:outline-none focus:border-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Theme Badge</label>
                        <input
                          type="text"
                          value={session.theme}
                          onChange={(e) => updateSession(day.key, index, 'theme', e.target.value)}
                          className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg px-3 py-2.5 focus:outline-none focus:border-blue-500"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}

          <button
            onClick={handleSave}
            disabled={saving}
            className="w-full mt-4 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-xl font-bold transition-colors disabled:opacity-50"
          >
            <Save size={18} /> {saving ? 'Saving...' : 'Save Agenda Updates'}
          </button>
        </div>
      </div>
    </div>
  );
}
