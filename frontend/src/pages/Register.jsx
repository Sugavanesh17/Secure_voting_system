import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, UserPlus, ChevronRight, AlertCircle, ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);
    try {
      await register(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-center items-center px-4 relative overflow-hidden font-sans">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-950 to-slate-950 z-0"></div>
      
      <Link to="/" className="absolute top-8 left-8 flex items-center space-x-3 text-white z-20 group">
         <div className="p-2 bg-blue-600/20 rounded-lg border border-blue-500/30">
            <ShieldCheck className="w-5 h-5 text-blue-500" />
         </div>
         <span className="font-bold tracking-wider text-xl group-hover:text-blue-400 transition-colors">SECUREVOTE</span>
      </Link>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-3xl shadow-2xl p-10 relative z-10 my-10">
        
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-emerald-600/20 rounded-2xl border border-emerald-500/30">
            <UserPlus className="w-8 h-8 text-emerald-500" />
          </div>
        </div>
        
        <h2 className="text-3xl font-extrabold text-center text-white mb-2 tracking-tight">Node Registration</h2>
        <p className="text-center text-slate-400 mb-6 text-sm font-light">Generate an encrypted profile in the ledger.</p>
        
        {error && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center bg-red-900/30 border border-red-500/50 text-red-400 p-4 rounded-xl mb-6 text-sm font-medium">
            <AlertCircle className="w-5 h-5 mr-3 flex-shrink-0" /> {error}
          </motion.div>
        )}

        <div className="bg-blue-900/20 border border-blue-500/20 p-4 rounded-xl mb-6 flex items-start space-x-3">
           <ShieldAlert className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
           <p className="text-xs text-blue-200 font-light leading-relaxed">
             We employ PBKDF2 bcrypt-10 factors. Your password is mathematically warped beyond recovery.
           </p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">Identity Matrix (Email)</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
              className="w-full px-5 py-4 bg-slate-950 border border-slate-800 rounded-xl text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all placeholder-slate-600 font-mono text-sm" placeholder="citizen@secure.node" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">Master Key (Password)</label>
            <input type="password" required minLength="6" value={password} onChange={(e) => setPassword(e.target.value)}
              className="w-full px-5 py-4 bg-slate-950 border border-slate-800 rounded-xl text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all placeholder-slate-600 tracking-[0.3em] text-lg" placeholder="••••••••" />
          </div>
          <button type="submit" disabled={isSubmitting} className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-4 rounded-xl transition-all shadow-[0_0_15px_rgba(16,185,129,0.4)] hover:shadow-[0_0_25px_rgba(16,185,129,0.6)] flex items-center justify-center mt-6">
             {isSubmitting ? <span className="animate-pulse flex items-center"><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-3"></div> Generating Profile...</span> : <>Register Node <ChevronRight className="ml-2 w-5 h-5" /></>}
          </button>
        </form>
        
        <p className="mt-8 text-center text-slate-500 text-sm font-medium">
          Already part of the network? <Link to="/login" className="text-emerald-500 hover:text-emerald-400 hover:underline transition-colors">Access gateway here</Link>
        </p>
      </motion.div>
    </div>
  );
}
