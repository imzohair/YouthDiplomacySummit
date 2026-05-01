import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAdminSession, logoutAdmin } from '../firebase/auth';
import { Shield, LogOut, Users, FileText, Calendar, Vote, Activity, Trophy } from 'lucide-react';

import ManageCredentials from './components/ManageCredentials';
import ManageAbout from './components/ManageAbout';
import ManageAgenda from './components/ManageAgenda';
import ManageVoting from './components/ManageVoting';
import LiveMonitor from './components/LiveMonitor';
import ManageScoreboard from './components/ManageScoreboard';

export default function AdminPanel() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('voting');

  useEffect(() => {
    if (!getAdminSession()) navigate('/admin');
  }, [navigate]);

  const tabs = [
    { id: 'voting', label: 'Manage Voting', icon: Vote },
    { id: 'monitor', label: 'Live Monitor', icon: Activity },
    { id: 'agenda', label: 'Agenda', icon: Calendar },
    { id: 'about', label: 'About Content', icon: FileText },
    { id: 'credentials', label: 'Credentials', icon: Users },
    { id: 'scoreboard', label: '🏆 Scoreboard', icon: Trophy }
  ];

  return (
    <div className="min-h-screen w-full bg-slate-950 font-inter text-slate-300">
      
      {/* Admin Navbar */}
      <nav className="sticky top-0 z-50 bg-slate-900 border-b border-slate-800 px-6 py-4">
        <div className="max-w-[1400px] mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center border border-blue-500/30 text-blue-400">
              <Shield size={20} />
            </div>
            <div>
              <div className="font-syne font-bold text-lg text-white leading-tight">YDS Admin Control</div>
              <div className="text-[10px] uppercase tracking-widest text-slate-500 font-medium">System Operator</div>
            </div>
          </div>
          
          <button 
            onClick={logoutAdmin}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors text-sm font-medium"
          >
            <LogOut size={16} /> Logout
          </button>
        </div>
      </nav>

      <div className="max-w-[1400px] mx-auto px-6 py-8 flex flex-col md:flex-row gap-8">
        
        {/* Sidebar Navigation */}
        <aside className="w-full md:w-64 shrink-0 space-y-1">
          <div className="text-[10px] font-bold text-slate-600 tracking-widest uppercase mb-4 px-3">Management</div>
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-colors ${
                activeTab === tab.id 
                  ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-900 border border-transparent'
              }`}
            >
              <tab.icon size={18} />
              {tab.label}
            </button>
          ))}
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 bg-slate-900/50 rounded-3xl border border-slate-800 p-6 md:p-10 min-h-[70vh]">
          {activeTab === 'voting' && <ManageVoting />}
          {activeTab === 'monitor' && <LiveMonitor />}
          {activeTab === 'agenda' && <ManageAgenda />}
          {activeTab === 'about' && <ManageAbout />}
          {activeTab === 'credentials' && <ManageCredentials />}
          {activeTab === 'scoreboard' && <ManageScoreboard />}
        </main>
        
      </div>
    </div>
  );
}
