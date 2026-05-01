import NSSLogo from '../../components/NSSLogo';

export default function DashboardFooter() {
  return (
    <footer className="mt-20 py-10 bg-white/40 border-t border-white/60">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-3">
          <NSSLogo size={24} />
          <div className="flex flex-col">
            <span className="font-syne font-bold text-[13px] text-slate-900 leading-tight">Youth Diplomacy Summit 2026</span>
            <span className="font-inter font-medium text-[10px] text-slate-500 uppercase tracking-widest">Powered by NSS</span>
          </div>
        </div>
        
        <div className="flex items-center gap-2 bg-green-50 px-4 py-1.5 rounded-full border border-green-100">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          <span className="font-inter text-[11px] font-semibold text-green-700 uppercase tracking-wider">Systems Online</span>
        </div>
        
        <div className="font-inter text-[12px] text-slate-500 font-medium">
          © 2026 NSS DIPLOMATIC DIVISION
        </div>
      </div>
    </footer>
  );
}
