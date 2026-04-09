import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, LogIn, ChevronRight, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);
    try {
      const user = await login(email, password);
      if (user.role === 'admin') navigate('/admin');
      else navigate('/dashboard');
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
        className="w-full max-w-md bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-3xl shadow-2xl p-10 relative z-10">
        
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-blue-600/20 rounded-2xl border border-blue-500/30">
            <LogIn className="w-8 h-8 text-blue-500" />
          </div>
        </div>
        
        <h2 className="text-3xl font-extrabold text-center text-white mb-2 tracking-tight">Access Node</h2>
        <p className="text-center text-slate-400 mb-8 text-sm font-light">Authenticate using your encrypted credentials.</p>
        
        {error && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center bg-red-900/30 border border-red-500/50 text-red-400 p-4 rounded-xl mb-6 text-sm font-medium shadow-[0_0_15px_rgba(239,68,68,0.2)]">
            <AlertCircle className="w-5 h-5 mr-3 flex-shrink-0" /> {error}
          </motion.div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">Target Interface (Email)</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
              className="w-full px-5 py-4 bg-slate-950 border border-slate-800 rounded-xl text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder-slate-600 font-mono text-sm" placeholder="user@secure.node" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">Cryptographic Key (Password)</label>
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
              className="w-full px-5 py-4 bg-slate-950 border border-slate-800 rounded-xl text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder-slate-600 tracking-[0.3em] text-lg" placeholder="••••••••" />
          </div>
          <button type="submit" disabled={isSubmitting} className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl transition-all shadow-[0_0_15px_rgba(37,99,235,0.4)] hover:shadow-[0_0_25px_rgba(37,99,235,0.6)] flex items-center justify-center mt-6">
            {isSubmitting ? <span className="animate-pulse flex items-center"><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-3"></div> Authenticating...</span> : <>Initiate Handshake <ChevronRight className="ml-2 w-5 h-5" /></>}
          </button>
        </form>
        
        <p className="mt-8 text-center text-slate-500 text-sm font-medium">
          Unregistered node? <Link to="/register" className="text-blue-500 hover:text-blue-400 hover:underline transition-colors">Establish connection here</Link>
        </p>
      </motion.div>
    </div>
  );
}
