import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getSession } from '../firebase/auth';
import { getCommitteeContent } from '../firebase/db';

import DashboardNavbar from './components/DashboardNavbar';
import DashboardFooter from './components/DashboardFooter';
import DisclaimerBanner from './components/DisclaimerBanner';
import AboutSection from './components/AboutSection';
import AgendaSection from './components/AgendaSection';
import VotingPanel from './components/VotingPanel';
import ScoreboardSection from './components/ScoreboardSection';

export default function CommitteeDashboard() {
  const { committeeId } = useParams();
  const navigate = useNavigate();
  const [session, setSession] = useState(null);
  const [content, setContent] = useState(null);

  useEffect(() => {
    const s = getSession(committeeId);
    if (!s || !s.loggedIn) {
      navigate(`/committee/${committeeId}/login`);
    } else {
      setSession(s);
      getCommitteeContent(committeeId.toUpperCase()).then(setContent);
    }
  }, [committeeId, navigate]);

  if (!session || !content) return <div className="min-h-screen bg-[#dce8f5]" />;

  return (
    <div className="min-h-screen w-full relative bg-[#dce8f5] overflow-x-hidden font-inter text-slate-900">
      <DashboardNavbar session={session} committeeId={committeeId} />
      
      <main className="pt-24 pb-12 w-full max-w-[1200px] mx-auto px-4 sm:px-6 space-y-16">
        {/* HERO / WELCOME SECTION */}
        <section className="animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
          <h1 className="font-syne font-bold text-4xl md:text-5xl text-slate-900 tracking-tight">
            Welcome, Delegate of <span className="text-[#3b6fe8]">{session.flagEmoji} {session.nation}</span>
          </h1>
          <p className="mt-2 font-inter font-medium text-lg text-[#3b6fe8] uppercase tracking-wider">
            {session.committee} Committee
          </p>
          <p className="mt-4 text-slate-600 max-w-2xl text-lg leading-relaxed">
            {content.about.split('.')[0]}.
          </p>
          
          <div className="mt-8 flex flex-wrap gap-4">
            <div className="bg-white px-6 py-4 rounded-2xl shadow-[0_4px_24px_rgba(59,111,232,0.10)] border border-[#e2ecf7] flex items-center gap-3">
              <span className="font-syne font-bold text-2xl text-[#3b6fe8]">20</span>
              <div className="flex flex-col">
                <span className="font-bold text-xs text-slate-900 uppercase">Nations</span>
                <span className="text-[11px] text-slate-500 uppercase">Active Delegates</span>
              </div>
            </div>
            <div className="bg-white px-6 py-4 rounded-2xl shadow-[0_4px_24px_rgba(59,111,232,0.10)] border border-[#e2ecf7] flex items-center gap-3">
              <span className="font-syne font-bold text-2xl text-[#3b6fe8]">Day 1</span>
              <div className="flex flex-col">
                <span className="font-bold text-xs text-slate-900 uppercase">Active</span>
                <span className="text-[11px] text-slate-500 uppercase">Session in Progress</span>
              </div>
            </div>
          </div>
        </section>

        <AboutSection content={content} committee={session.committee} />
        <VotingPanel session={session} committee={session.committee} content={content} />
        <ScoreboardSection committee={session.committee} session={session} />
        <AgendaSection content={content} committee={session.committee} />

        <section id="contact" className="scroll-mt-32">
          <h2 className="font-syne font-bold text-2xl mb-6 text-slate-900">Contact & Support</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-[0_4px_24px_rgba(59,111,232,0.10)] border border-[#e2ecf7]">
              <div className="font-bold text-slate-900 mb-1">Email Support</div>
              <div className="text-slate-500 text-sm">mun@nss.edu</div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-[0_4px_24px_rgba(59,111,232,0.10)] border border-[#e2ecf7]">
              <div className="font-bold text-slate-900 mb-1">Location</div>
              <div className="text-slate-500 text-sm">NSS Conference Hall, MJCET</div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-[0_4px_24px_rgba(59,111,232,0.10)] border border-[#e2ecf7]">
              <div className="font-bold text-slate-900 mb-1">Event Date</div>
              <div className="text-slate-500 text-sm">May 1–2, 2026 · Hyderabad</div>
            </div>
          </div>
        </section>

        <DisclaimerBanner session={session} />
      </main>

      <DashboardFooter />
    </div>
  );
}
