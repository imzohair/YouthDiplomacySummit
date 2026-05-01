import { useState, useEffect } from 'react';
import { getAllCredentials, seedFirestore } from '../../firebase/db';
import { Search, Database } from 'lucide-react';

export default function ManageCredentials() {
  const [creds, setCreds] = useState([]);
  const [filter, setFilter] = useState('ALL');
  const [search, setSearch] = useState('');
  const [showPwd, setShowPwd] = useState({});
  const [seeding, setSeeding] = useState(false);

  useEffect(() => {
    getAllCredentials().then(setCreds);
  }, []);

  const handleSeed = async () => {
    if (confirm("Are you sure you want to seed the database? This will overwrite existing data with the 80 default credentials.")) {
      setSeeding(true);
      try {
        await seedFirestore();
        alert("Firestore successfully seeded with 80 credentials and default state!");
        // Refresh
        const fresh = await getAllCredentials();
        setCreds(fresh);
      } catch (e) {
        alert("Error seeding Firestore. Check console.");
      } finally {
        setSeeding(false);
      }
    }
  };

  const togglePwd = (email) => {
    setShowPwd(prev => ({ ...prev, [email]: !prev[email] }));
  };

  const filtered = creds.filter(c => {
    if (filter !== 'ALL' && c.committee !== filter) return false;
    if (search && !c.nation.toLowerCase().includes(search.toLowerCase()) && !c.email.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="flex flex-col h-[70vh]">
      <div className="mb-6 flex flex-col md:flex-row justify-between gap-4 items-end">
        <div>
          <div className="flex items-center gap-4 mb-2">
            <h2 className="text-2xl font-syne font-bold text-white">Delegate Credentials</h2>
            <button 
              onClick={handleSeed}
              disabled={seeding}
              className="flex items-center gap-2 bg-blue-600/20 text-blue-400 hover:bg-blue-600 hover:text-white px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors disabled:opacity-50 border border-blue-500/30"
            >
              <Database size={14} />
              {seeding ? 'Seeding...' : 'Seed Database'}
            </button>
          </div>
          <p className="text-slate-400 text-sm">View all 80 provisioned accounts.</p>
        </div>
        
        <div className="flex gap-4 w-full md:w-auto">
          <select 
            value={filter} 
            onChange={e => setFilter(e.target.value)}
            className="bg-slate-800 border border-slate-700 text-white rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-blue-500"
          >
            <option value="ALL">All Committees</option>
            <option value="WHO">WHO</option>
            <option value="UNHRC">UNHRC</option>
            <option value="UNGA">UNGA</option>
            <option value="ECOSOC">ECOSOC</option>
          </select>
          
          <div className="relative flex-1 md:w-64">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input 
              type="text" 
              placeholder="Search nation or email..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-auto rounded-xl border border-slate-800 custom-scrollbar">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800/80 sticky top-0 font-medium text-slate-400">
            <tr>
              <th className="px-6 py-3">Committee</th>
              <th className="px-6 py-3">Nation</th>
              <th className="px-6 py-3">Email Address</th>
              <th className="px-6 py-3">Password</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50 bg-slate-900/30">
            {filtered.map(c => (
              <tr key={c.email} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-6 py-3 font-bold text-white">{c.committee}</td>
                <td className="px-6 py-3">{c.flagEmoji} {c.nation}</td>
                <td className="px-6 py-3 font-mono text-[13px] text-blue-300">{c.email}</td>
                <td className="px-6 py-3">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[13px] bg-slate-950 px-2 py-1 rounded border border-slate-800 min-w-[120px]">
                      {showPwd[c.email] ? c.password : '••••••••'}
                    </span>
                    <button onClick={() => togglePwd(c.email)} className="text-xs text-slate-500 hover:text-blue-400">
                      {showPwd[c.email] ? 'Hide' : 'Show'}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={4} className="px-6 py-8 text-center text-slate-500">No credentials found matching your criteria.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
