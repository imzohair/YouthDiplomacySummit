import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, Loader2 } from 'lucide-react';
import { loginAdmin } from '../firebase/auth';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const checkLockout = () => {
    const lockout = localStorage.getItem('admin_lockout_time');
    if (lockout) {
      const remaining = new Date(lockout).getTime() - new Date().getTime();
      if (remaining > 0) return Math.ceil(remaining / 60000);
      else localStorage.removeItem('admin_lockout_time');
    }
    return 0;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    const lockoutMins = checkLockout();
    if (lockoutMins > 0) {
      setError(`Too many failed attempts. Try again in ${lockoutMins} minutes.`);
      return;
    }

    setLoading(true);
    try {
      await loginAdmin(email, password);
      localStorage.removeItem('admin_failed_attempts');
      navigate('/admin/dashboard');
    } catch (err) {
      let attempts = parseInt(localStorage.getItem('admin_failed_attempts') || '0') + 1;
      if (attempts >= 5) {
        localStorage.setItem('admin_lockout_time', new Date(Date.now() + 15 * 60000).toISOString());
        setError("Account locked for 15 minutes due to too many failed attempts.");
      } else {
        localStorage.setItem('admin_failed_attempts', attempts.toString());
        setError(`Invalid credentials. ${5 - attempts} attempts remaining.`);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-slate-950 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      
      {/* Dark background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-[#3b6fe8]/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-purple-500/10 blur-[100px] rounded-full" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8 relative z-10 shadow-2xl"
      >
        <div className="flex flex-col items-center mb-8 text-center">
          <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center mb-4 border border-slate-700">
            <Lock className="text-[#3b6fe8]" size={24} />
          </div>
          <h2 className="font-syne font-bold text-[24px] text-white leading-tight">YDS Admin Panel</h2>
          <p className="font-inter text-[14px] text-slate-400 mt-1">Secure portal for summit administrators</p>
        </div>

        <motion.form 
          onSubmit={handleLogin} 
          className="space-y-4"
          animate={error ? { x: [-10, 10, -10, 10, 0] } : {}}
          transition={{ duration: 0.4 }}
        >
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Mail size={18} className="text-slate-500" />
            </div>
            <input 
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Admin Email"
              required
              className="w-full pl-11 pr-4 py-3.5 bg-slate-950 border border-slate-800 rounded-xl font-inter text-[14px] text-white placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-[#3b6fe8] focus:border-[#3b6fe8] transition-all"
            />
          </div>

          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Lock size={18} className="text-slate-500" />
            </div>
            <input 
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Admin Password"
              required
              className="w-full pl-11 pr-4 py-3.5 bg-slate-950 border border-slate-800 rounded-xl font-inter text-[14px] text-white placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-[#3b6fe8] focus:border-[#3b6fe8] transition-all"
            />
          </div>

          {error && (
            <div className="text-red-400 text-[13px] font-inter text-center font-medium bg-red-950/50 py-2 rounded-lg border border-red-900/50">
              {error}
            </div>
          )}

          <button 
            type="submit" 
            disabled={loading}
            className="w-full mt-4 py-3.5 bg-[#3b6fe8] hover:bg-[#3260c8] text-white rounded-xl font-inter font-semibold text-[15px] transition-colors flex justify-center items-center gap-2 shadow-[0_4px_14px_rgba(59,111,232,0.3)] disabled:opacity-70"
          >
            {loading ? <Loader2 size={20} className="animate-spin" /> : 'Authenticate'}
          </button>
        </motion.form>
      </motion.div>
    </div>
  );
}
