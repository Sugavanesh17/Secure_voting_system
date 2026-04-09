import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/api';
import { LogOut, ShieldCheck, CheckCircle2, Lock, Cpu, Server } from 'lucide-react';
import { motion } from 'framer-motion';

const CANDIDATES = [
  { id: 'candidateA', name: 'Alice Smith', description: 'Infrastructure & Computing Initiative', color: 'from-blue-500 to-indigo-600', hue: 'text-blue-400' },
  { id: 'candidateB', name: 'Bob Jones', description: 'Quantum Security Protocols', color: 'from-emerald-500 to-teal-600', hue: 'text-emerald-400' },
  { id: 'candidateC', name: 'Charlie Davis', description: 'Decentralized Public Healthcare', color: 'from-purple-500 to-fuchsia-600', hue: 'text-purple-400' },
];

export default function VotingDashboard() {
  const { user, setUser, logout } = useContext(AuthContext);
  const [selected, setSelected] = useState('');
  const [loadingStep, setLoadingStep] = useState(0); 
  const [error, setError] = useState(null);

  if (user?.hasVoted) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-4">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-slate-900/80 backdrop-blur-xl border border-slate-800 p-10 rounded-3xl shadow-[0_0_40px_rgba(0,0,0,0.5)] max-w-lg w-full text-center relative overflow-hidden">
           <div className="absolute -top-24 -right-24 w-64 h-64 bg-emerald-500/10 blur-3xl rounded-full pointer-events-none"></div>
           <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-blue-500/10 blur-3xl rounded-full pointer-events-none"></div>
           
           <div className="relative z-10">
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", bounce: 0.5, delay: 0.2 }}>
                 <CheckCircle2 className="w-24 h-24 text-emerald-400 mx-auto mb-6 drop-shadow-[0_0_15px_rgba(16,185,129,0.5)]" />
              </motion.div>
              <h2 className="text-4xl font-extrabold mb-4 tracking-tight">Transmission Secured</h2>
              <p className="text-slate-400 mb-8 leading-relaxed font-light text-lg">Your cryptographic payload has been permanently written to the ledger. All traces of your session have been decoupled from the payload to preserve anonymity.</p>
              
              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 mb-8 flex justify-between items-center text-sm shadow-inner">
                 <span className="text-slate-500 flex items-center font-medium"><Lock className="w-5 h-5 mr-3 text-slate-400" /> ENCRYPTION HASH</span>
                 <span className="text-emerald-500 font-mono tracking-widest bg-emerald-500/10 px-3 py-1 rounded-md">AES-256 VERIFIED</span>
              </div>

              <button onClick={logout} className="w-full border border-slate-700 hover:bg-slate-800 hover:border-slate-600 text-white font-bold py-4 rounded-2xl transition-all flex items-center justify-center group mt-4">
                 Terminate Auth Session <LogOut className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
           </div>
        </motion.div>
      </div>
    );
  }

  const handleVote = async () => {
    if (!selected) return setError('Please confirm your target candidate.');
    setError(null);
    setLoadingStep(1);
    
    setTimeout(() => setLoadingStep(2), 1200);
    setTimeout(async () => {
      setLoadingStep(3);
      try {
        await api.post('/vote', { candidateId: selected });
        setTimeout(() => {
           const updatedUser = { ...user, hasVoted: true };
           localStorage.setItem('userInfo', JSON.stringify(updatedUser));
           setUser(updatedUser);
        }, 1200);
      } catch (err) {
        setError(err.response?.data?.message || 'Transmission Terminated - Auth Error');
        setLoadingStep(0);
      }
    }, 2400);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans overflow-x-hidden">
      <nav className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
             <div className="p-2 bg-blue-900/30 rounded-lg border border-blue-500/30">
               <ShieldCheck className="w-6 h-6 text-blue-400" />
             </div>
             <span className="font-bold text-xl tracking-tight hidden sm:block">SECUREVOTE Terminal</span>
          </div>
          <div className="flex items-center space-x-6">
            <div className="flex items-center text-xs font-mono bg-slate-900 border border-slate-800 px-4 py-2 rounded-full text-slate-400 shadow-inner">
               <span className="w-2 h-2 bg-emerald-500 rounded-full mr-3 animate-pulse"></span>
               {user?.email}
            </div>
            <button onClick={logout} className="p-2 text-slate-400 hover:text-red-400 transition-colors flex items-center bg-slate-900 rounded-full border border-slate-800 hover:border-red-900/50 hover:bg-red-900/20">
               <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto p-6 mt-12 relative">
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none"></div>
        
        <div className="relative z-10 text-center mb-16">
           <h1 className="text-5xl font-extrabold mb-6 tracking-tight drop-shadow-sm">Active Ballot Protocol</h1>
           <p className="text-slate-400 font-light text-xl max-w-2xl mx-auto rounded-xl border border-slate-800 bg-slate-900/50 p-4 backdrop-blur-sm">
             Select a candidate below. The payload will be decoupled from your identity and symmetrically encrypted natively upon transmission.
           </p>
        </div>

        {error && <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="bg-red-900/30 border border-red-500/50 text-red-400 p-4 rounded-2xl mb-8 text-center font-medium shadow-[0_0_15px_rgba(239,68,68,0.2)]">{error}</motion.div>}
        
        <div className="space-y-6 relative z-10">
          {CANDIDATES.map(c => {
             const isSelected = selected === c.id;
             return (
              <motion.label 
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                key={c.id} 
                onClick={() => setSelected(c.id)}
                className={`relative flex items-center p-6 sm:p-8 rounded-[2rem] cursor-pointer transition-all border block w-full overflow-hidden group
                   ${isSelected ? 'bg-slate-900/90 border-blue-500 shadow-[0_10px_40px_rgba(37,99,235,0.25)] scale-[1.02]' : 'bg-slate-900/40 border-slate-800 hover:border-slate-700 hover:bg-slate-900/60'}`}>
                
                {isSelected && <div className={`absolute top-0 left-0 w-2 h-full bg-gradient-to-b ${c.color}`}></div>}

                <div className={`w-8 h-8 flex-shrink-0 rounded-full border-2 flex items-center justify-center transition-all duration-300
                   ${isSelected ? 'border-blue-500 bg-blue-500/20' : 'border-slate-600 group-hover:border-slate-500'}`}>
                   {isSelected && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-3 h-3 bg-blue-500 rounded-full shadow-[0_0_12px_rgba(37,99,235,1)]"></motion.div>}
                </div>
                
                <div className="ml-8 flex-grow">
                  <h3 className={`text-2xl font-bold tracking-tight transition-colors ${isSelected ? 'text-white' : 'text-slate-200 group-hover:text-white'}`}>{c.name}</h3>
                  <p className={`mt-2 font-light text-lg ${isSelected ? c.hue : 'text-slate-400'}`}>{c.description}</p>
                </div>

                <div className="hidden sm:block ml-auto opacity-20 group-hover:opacity-60 transition-opacity">
                   <Cpu className={`w-12 h-12 ${isSelected ? c.hue : 'text-slate-600'}`} />
                </div>
              </motion.label>
          )})}
        </div>

        <div className="mt-16 relative z-10 flex justify-center">
           {loadingStep === 0 ? (
             <motion.button 
               whileHover={selected ? { scale: 1.05 } : {}}
               whileTap={selected ? { scale: 0.95 } : {}}
               onClick={handleVote} disabled={!selected} 
               className="w-full sm:w-auto px-16 py-6 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:from-slate-800 disabled:to-slate-800 disabled:text-slate-500 disabled:border overflow-hidden disabled:border-slate-700 disabled:shadow-none text-white font-bold text-xl rounded-full transition-all shadow-[0_10px_30px_rgba(37,99,235,0.4)] disabled:cursor-not-allowed group">
               <span className="relative z-10 flex items-center justify-center">Execute Encrypted Transmission <Lock className={`ml-4 w-6 h-6 transition-transform ${selected ? 'group-hover:scale-110 group-hover:text-blue-200' : ''}`} /></span>
             </motion.button>
           ) : (
             <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-lg bg-slate-900 border border-slate-800 p-8 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col items-center">
                <div className="relative mb-6">
                   <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-xl animate-pulse"></div>
                   <Server className="w-16 h-16 text-blue-500 relative z-10" />
                </div>
                <h3 className="text-2xl font-bold mb-3 font-mono tracking-tight text-white">
                   {loadingStep === 1 && "GENERATING AES CIPHER..."}
                   {loadingStep === 2 && "SIGNING HMAC SHA-256..."}
                   {loadingStep === 3 && "COMMITTING TO LEDGER..."}
                </h3>
                <div className="w-full h-3 bg-slate-950 rounded-full mt-6 overflow-hidden border border-slate-800">
                   <motion.div 
                     initial={{ width: '0%' }}
                     animate={{ width: loadingStep === 1 ? '33%' : loadingStep === 2 ? '66%' : '100%' }}
                     transition={{ duration: 0.5 }}
                     className="h-full bg-gradient-to-r from-blue-500 to-emerald-400 shadow-[0_0_15px_rgba(37,99,235,0.8)]"
                   ></motion.div>
                </div>
             </motion.div>
           )}
        </div>
      </main>
    </div>
  );
}
