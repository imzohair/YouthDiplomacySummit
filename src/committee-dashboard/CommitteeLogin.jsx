import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, Loader2 } from 'lucide-react';
import { loginCommittee } from '../firebase/auth';

const committeeDetails = {
  who: { acronym: 'WHO', name: 'World Health Organization', color: '#10b981' },
  unhrc: { acronym: 'UNHRC', name: 'Human Rights Council', color: '#8b5cf6' },
  unga: { acronym: 'UNGA', name: 'General Assembly', color: '#3b6fff' },
  ecosoc: { acronym: 'ECOSOC', name: 'Economic & Social Council', color: '#06b6d4' }
};

export default function CommitteeLogin() {
  const { committeeId } = useParams();
  const navigate = useNavigate();
  const committee = committeeDetails[committeeId?.toLowerCase()] || committeeDetails.who;

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      await loginCommittee(committee.acronym, email, password);
      navigate(`/committee/${committeeId}/dashboard`);
    } catch (err) {
      setError(err.message || 'Invalid credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 relative" 
         style={{ background: 'linear-gradient(135deg, #dce8f5 0%, #c8ddf0 100%)' }}>
      
      {/* Background Dots */}
      <div className="absolute inset-0 bg-lines opacity-50 pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="w-full max-w-md bg-white rounded-[24px] shadow-[0_8px_32px_rgba(59,111,232,0.15)] p-8 relative z-10"
      >
        <div className="flex flex-col items-center mb-8 text-center">
          <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[12px] font-inter font-bold tracking-wider uppercase mb-3"
               style={{ background: `${committee.color}15`, color: committee.color }}>
            {committee.acronym}
          </div>
          <h2 className="font-syne font-bold text-[24px] text-slate-900 leading-tight">Welcome, Delegate</h2>
          <p className="font-inter text-[14px] text-slate-500 mt-1">Sign in with your committee credentials</p>
        </div>

        <motion.form 
          onSubmit={handleLogin} 
          className="space-y-4"
          animate={error ? { x: [-10, 10, -10, 10, 0] } : {}}
          transition={{ duration: 0.4 }}
        >
          {/* Email Field */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Mail size={18} className="text-slate-400" />
            </div>
            <input 
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="delegate@committee.com"
              required
              className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-full font-inter text-[14px] text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#3b6fe8] focus:border-transparent transition-all"
            />
          </div>

          {/* Password Field */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Lock size={18} className="text-slate-400" />
            </div>
            <input 
              type={showPwd ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              className="w-full pl-11 pr-12 py-3.5 bg-slate-50 border border-slate-200 rounded-full font-inter text-[14px] text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#3b6fe8] focus:border-transparent transition-all"
            />
            <button 
              type="button" 
              onClick={() => setShowPwd(!showPwd)}
              className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
            >
              {showPwd ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {/* Error Message */}
          {error && (
            <div className="text-red-500 text-[13px] font-inter text-center font-medium bg-red-50 py-2 rounded-lg">
              {error}
            </div>
          )}

          {/* Submit Button */}
          <button 
            type="submit" 
            disabled={loading}
            className="w-full mt-2 py-3.5 bg-[#3b6fe8] hover:bg-[#3260c8] text-white rounded-full font-inter font-semibold text-[15px] transition-colors flex justify-center items-center gap-2 shadow-[0_4px_14px_rgba(59,111,232,0.3)] disabled:opacity-70"
          >
            {loading ? <Loader2 size={20} className="animate-spin" /> : 'Enter Committee Dashboard'}
          </button>
        </motion.form>

        <div className="mt-8 text-center">
          <Link to="/" className="font-inter text-[13px] text-slate-500 hover:text-slate-800 transition-colors">
            ← Back to Committees
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
