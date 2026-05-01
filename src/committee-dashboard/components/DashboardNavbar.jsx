import { useState, useEffect } from 'react';
import { logoutCommittee } from '../../firebase/auth';

export default function DashboardNavbar({ session, committeeId }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({ top: el.offsetTop - 100, behavior: 'smooth' });
    }
  };

  return (
    <div className={`fixed top-4 left-1/2 -translate-x-1/2 w-full max-w-[1400px] px-4 z-[9000] transition-all duration-300 ${scrolled ? 'top-2' : ''}`}>
      <div className="bg-white/85 backdrop-blur-md rounded-full px-6 py-3 flex items-center justify-between shadow-[0_4px_24px_rgba(59,111,232,0.10)] border border-white/40">
        
        {/* Left: Brand */}
        <div className="flex items-center gap-3">
          <img src="/yds-logo-transparent.png" alt="YDS Logo" className="w-8 h-8 object-contain" />
          <div className="flex flex-col">
            <span className="font-syne font-bold text-sm text-slate-900 leading-tight">YDS 2026</span>
            <span className="font-inter font-semibold text-[10px] tracking-wider text-[#3b6fe8] uppercase leading-tight">{session.committee} Committee</span>
          </div>
        </div>

        {/* Center: Links (Desktop) */}
        <div className="hidden md:flex items-center gap-8">
          <button onClick={() => scrollTo('about')} className="font-inter font-medium text-[13px] text-slate-600 hover:text-[#3b6fe8] transition-colors relative group">
            About
            <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#3b6fe8] transition-all group-hover:w-full" />
          </button>
          <button onClick={() => scrollTo('voting')} className="font-inter font-medium text-[13px] text-slate-600 hover:text-[#3b6fe8] transition-colors relative group">
            Voting Panel
            <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#3b6fe8] transition-all group-hover:w-full" />
          </button>
          <button onClick={() => scrollTo('scoreboard')} className="font-inter font-medium text-[13px] text-slate-600 hover:text-[#3b6fe8] transition-colors relative group">
            Scoreboard
            <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#3b6fe8] transition-all group-hover:w-full" />
          </button>
          <button onClick={() => scrollTo('agenda')} className="font-inter font-medium text-[13px] text-slate-600 hover:text-[#3b6fe8] transition-colors relative group">
            Agenda
            <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#3b6fe8] transition-all group-hover:w-full" />
          </button>
          <button onClick={() => scrollTo('contact')} className="font-inter font-medium text-[13px] text-slate-600 hover:text-[#3b6fe8] transition-colors relative group">
            Contact Us
            <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#3b6fe8] transition-all group-hover:w-full" />
          </button>
        </div>

        {/* Right: User profile & Logout */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 bg-[#dce8f5] px-3 py-1.5 rounded-full">
            <span>{session.flagEmoji}</span>
            <span className="font-inter font-semibold text-[12px] text-slate-900">{session.nation} Delegate</span>
          </div>
          <button 
            onClick={() => logoutCommittee(committeeId)}
            className="px-4 py-1.5 rounded-full border border-[#3b6fe8] text-[#3b6fe8] hover:bg-[#3b6fe8] hover:text-white transition-colors font-inter font-medium text-[12px]"
          >
            Logout →
          </button>
        </div>

      </div>
    </div>
  );
}
