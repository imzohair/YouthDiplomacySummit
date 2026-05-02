import { useEffect, useMemo, useState } from 'react';
import { RefreshCw, Save } from 'lucide-react';
import { subscribeToScoreboard, updateScoreboard, updateScoreboardNation, resetScoreboard } from '../../firebase/db';

const committees = ['WHO', 'UNHRC', 'UNGA', 'ECOSOC'];
const badgeOptions = [
  '',
  '🏅 Best Delegate',
  '⭐ Outstanding Delegate',
  '🎖️ Verbal Mention',
  '🌟 High Commendation',
  '📜 Commendation'
];
const flagByNation = {
  India: '🇮🇳', China: '🇨🇳', 'United States': '🇺🇸', Germany: '🇩🇪', France: '🇫🇷', Japan: '🇯🇵', Canada: '🇨🇦',
  'United Kingdom': '🇬🇧', Italy: '🇮🇹', Russia: '🇷🇺', Australia: '🇦🇺', Brazil: '🇧🇷', Spain: '🇪🇸', Mexico: '🇲🇽',
  'South Korea': '🇰🇷', 'Saudi Arabia': '🇸🇦', Indonesia: '🇮🇩', Netherlands: '🇳🇱', Turkey: '🇹🇷', Poland: '🇵🇱'
};

const normalizeScoreInput = (value) => {
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return 0;
  return Math.max(0, Math.min(200, parsed));
};

export default function ManageScoreboard() {
  const [committee, setCommittee] = useState('WHO');
  const [scoreboard, setScoreboard] = useState(null);
  const [draft, setDraft] = useState({});
  const [savingAll, setSavingAll] = useState(false);

  useEffect(() => subscribeToScoreboard(committee, (data) => {
    setScoreboard(data);
    setDraft(data?.scores || {});
  }), [committee]);

  const rows = useMemo(
    () => Object.entries(draft || {}).map(([nation, d]) => ({
      nation,
      score: Number(d?.score || 0),
      badge: d?.badge || ''
    })).sort((a, b) => b.score - a.score || a.nation.localeCompare(b.nation)),
    [draft]
  );

  const updateRow = (nation, patch) => {
    setDraft((prev) => ({
      ...prev,
      [nation]: {
        ...(prev[nation] || { score: 0, rank: 0, badge: '' }),
        ...patch
      }
    }));
  };

  const saveRow = async (nation) => {
    const row = draft[nation] || { score: 0, badge: '' };
    try {
      await updateScoreboardNation(committee, nation, {
        score: normalizeScoreInput(row.score),
        badge: row.badge || '',
        rank: 0
      });
    } catch (error) {
      console.error('Failed to save scoreboard row:', error);
      alert('Failed to save this row. Please check Firebase rules/env and try again.');
    }
  };

  const saveAll = async () => {
    setSavingAll(true);
    try {
      const normalizedScores = Object.fromEntries(
        Object.entries(draft || {}).map(([nation, d]) => [
          nation,
          {
            score: normalizeScoreInput(d?.score),
            badge: d?.badge || '',
            rank: 0
          }
        ])
      );
      await updateScoreboard(committee, { scores: normalizedScores });
    } catch (error) {
      console.error('Failed to save all scoreboard rows:', error);
      alert('Failed to save all scores. Please check Firebase rules/env and try again.');
    } finally {
      setSavingAll(false);
    }
  };

  const top3 = [...rows].slice(0, 3);
  const avg = rows.length ? (rows.reduce((a, r) => a + r.score, 0) / rows.length).toFixed(1) : '0.0';
  const setCount = rows.filter((r) => r.score > 0).length;

  return (
    <div className="h-full flex flex-col">
      <div className="mb-8">
        <h2 className="text-2xl font-syne font-bold text-white mb-2">🏆 Scoreboard Management</h2>
        <p className="text-slate-400 text-sm">Update committee-wise scores and reveal or hide rankings for delegates in real time.</p>
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-6">
        <select
          value={committee}
          onChange={(e) => setCommittee(e.target.value)}
          className="bg-slate-800 border border-slate-700 text-white rounded-lg px-4 py-2"
        >
          {committees.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <button onClick={() => updateScoreboard(committee, { visible: true })} className="px-3 py-2 rounded-lg bg-green-600 hover:bg-green-500 text-white text-sm font-semibold">👁 Reveal Scores</button>
        <button onClick={() => updateScoreboard(committee, { visible: false })} className="px-3 py-2 rounded-lg bg-slate-700 hover:bg-slate-600 text-white text-sm font-semibold">🔒 Hide Scores</button>
        <button
          onClick={async () => {
            if (!confirm(`Reset all ${committee} scores to 0?`)) return;
            await resetScoreboard(committee);
          }}
          className="px-3 py-2 rounded-lg bg-red-600 hover:bg-red-500 text-white text-sm font-semibold inline-flex items-center gap-2"
        >
          <RefreshCw size={15} /> Reset All to 0
        </button>
        <div className={`ml-auto px-3 py-1.5 rounded-full text-xs font-bold ${scoreboard?.visible ? 'bg-green-500/15 text-green-400' : 'bg-red-500/15 text-red-400'}`}>
          {scoreboard?.visible ? '🟢 VISIBLE TO DELEGATES' : '🔴 HIDDEN FROM DELEGATES'}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 bg-slate-800 border border-slate-700 rounded-2xl p-4 overflow-x-auto">
          <table className="w-full min-w-[880px]">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wider text-slate-400 border-b border-slate-700">
                <th className="py-3 px-2">Nation</th>
                <th className="py-3 px-2">Flag</th>
                <th className="py-3 px-2">Score (0-200)</th>
                <th className="py-3 px-2">Badge / Award</th>
                <th className="py-3 px-2">Custom Badge</th>
                <th className="py-3 px-2">Save</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.nation} className="border-b border-slate-700/60">
                  <td className="py-2 px-2 text-sm font-semibold text-white">{row.nation}</td>
                  <td className="py-2 px-2 text-lg">{flagByNation[row.nation] || ''}</td>
                  <td className="py-2 px-2">
                    <input
                      type="number"
                      min={0}
                      max={200}
                      value={draft[row.nation]?.score ?? 0}
                      onChange={(e) => updateRow(row.nation, { score: e.target.value })}
                      className="w-24 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white"
                    />
                  </td>
                  <td className="py-2 px-2">
                    <select
                      value={badgeOptions.includes(draft[row.nation]?.badge || '') ? (draft[row.nation]?.badge || '') : ''}
                      onChange={(e) => updateRow(row.nation, { badge: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white"
                    >
                      <option value="">(None)</option>
                      {badgeOptions.filter(Boolean).map((badge) => <option key={badge} value={badge}>{badge}</option>)}
                    </select>
                  </td>
                  <td className="py-2 px-2">
                    <input
                      type="text"
                      value={draft[row.nation]?.badge || ''}
                      onChange={(e) => updateRow(row.nation, { badge: e.target.value })}
                      placeholder="Optional custom badge"
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white"
                    />
                  </td>
                  <td className="py-2 px-2">
                    <button onClick={() => saveRow(row.nation)} className="px-3 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold">Save ✓</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <button onClick={saveAll} disabled={savingAll} className="mt-4 w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold inline-flex items-center justify-center gap-2 disabled:opacity-70">
            <Save size={16} /> {savingAll ? 'Saving...' : 'Save All Changes'}
          </button>
        </div>

        <div className="bg-slate-800 border border-slate-700 rounded-2xl p-5">
          <h3 className="text-sm uppercase tracking-wider text-slate-400 font-bold mb-4">Committee Score Summary — {committee}</h3>
          <div className="space-y-2 text-sm text-slate-300">
            <div>Top Ranked: {top3[0] ? `🥇 ${top3[0].nation} (${top3[0].score})` : '-'}</div>
            <div>2nd Place: {top3[1] ? `🥈 ${top3[1].nation} (${top3[1].score})` : '-'}</div>
            <div>3rd Place: {top3[2] ? `🥉 ${top3[2].nation} (${top3[2].score})` : '-'}</div>
            <div>Avg Score: {avg}</div>
            <div>Scores Set: {setCount} / {rows.length}</div>
            <div>Visibility: {scoreboard?.visible ? '🟢 VISIBLE' : '🔴 HIDDEN'}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
