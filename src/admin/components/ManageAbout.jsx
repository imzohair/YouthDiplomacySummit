import { useState, useEffect } from 'react';
import { getCommitteeContent } from '../../firebase/db';
import { Save } from 'lucide-react';

export default function ManageAbout() {
  const [committee, setCommittee] = useState('WHO');
  const [content, setContent] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getCommitteeContent(committee).then(setContent);
  }, [committee]);

  const handleSave = () => {
    setSaving(true);
    // Simulate save
    setTimeout(() => {
      alert(`About section for ${committee} saved successfully!`);
      setSaving(false);
    }, 600);
  };

  if (!content) return null;

  return (
    <div>
      <div className="mb-8 flex flex-col md:flex-row justify-between md:items-end gap-4">
        <div>
          <h2 className="text-2xl font-syne font-bold text-white mb-2">Manage About Section</h2>
          <p className="text-slate-400 text-sm">Update the committee mandate and description text.</p>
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

      <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 max-w-4xl">
        <div className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">About Content</label>
            <textarea 
              defaultValue={content.about}
              rows={8}
              className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg px-4 py-4 focus:outline-none focus:border-blue-500 leading-relaxed font-inter"
            />
          </div>

          <button 
            onClick={handleSave}
            disabled={saving}
            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white py-3 px-8 rounded-xl font-bold transition-colors disabled:opacity-50"
          >
            <Save size={18} /> {saving ? 'Saving...' : 'Save Content'}
          </button>
        </div>
      </div>
    </div>
  );
}
