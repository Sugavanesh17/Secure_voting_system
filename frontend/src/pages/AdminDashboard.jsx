import { useState, useEffect, useContext } from 'react';
import api from '../utils/api';
import { AuthContext } from '../context/AuthContext';
import { LogOut, ShieldAlert, Users, Server, Activity, DatabaseZap, XOctagon } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';

const COLORS = ['#818cf8', '#34d399', '#c084fc', '#fbbf24', '#f87171'];

export default function AdminDashboard() {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { logout } = useContext(AuthContext);

  useEffect(() => {
    fetchResults();
    const interval = setInterval(fetchResults, 8000); // Polling 
    return () => clearInterval(interval);
  }, []);

  const fetchResults = async () => {
    try {
      const { data } = await api.get('/admin/results');
      setResults(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch results');
    } finally {
      setLoading(false);
    }
  };

  if (loading && !results) return (
     <div className="min-h-screen bg-[#020617] flex flex-col items-center justify-center text-white">
        <Server className="w-14 h-14 text-indigo-500 animate-pulse mb-6 drop-shadow-[0_0_20px_rgba(99,102,241,0.5)]" />
        <h2 className="text-2xl font-bold tracking-[0.2em] text-slate-300">DECIPHERING LEDGER</h2>
     </div>
  );

  const chartData = Object.entries(results?.tally || {}).map(([name, value]) => ({ name, value }));

  return (
    <div className="min-h-screen bg-[#020617] text-white font-sans overflow-x-hidden selection:bg-indigo-500/30 pb-16">
      
      {/* Premium Navbar */}
      <nav className="border-b border-indigo-900/30 bg-[#020617]/80 backdrop-blur-2xl sticky top-0 z-50 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-4">
             <div className="p-2.5 bg-rose-500/10 rounded-xl border border-rose-500/20 shadow-[inset_0_0_20px_rgba(244,63,94,0.1)]">
               <ShieldAlert className="w-6 h-6 text-rose-500" />
             </div>
             <div>
               <span className="font-extrabold text-xl tracking-tight text-white flex items-center">
                 ADMIN<span className="text-indigo-400">OPS</span> 
               </span>
               <div className="flex items-center text-rose-400 font-mono text-[10px] uppercase tracking-widest mt-0.5">
                  <div className="w-1.5 h-1.5 bg-rose-500 rounded-full mr-2 animate-pulse"></div> Level 5 Clearance
               </div>
             </div>
          </div>
          <button onClick={logout} className="text-slate-400 hover:text-white transition-colors flex items-center text-sm font-semibold bg-slate-800/50 hover:bg-slate-800 px-5 py-2.5 rounded-full border border-slate-700/50 hover:border-slate-600">
             <LogOut className="w-4 h-4 mr-2" /> Disconnect
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-6 mt-6">
        
        {/* Glow behind cards */}
        <div className="absolute top-40 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[400px] bg-indigo-900/10 blur-[150px] rounded-full pointer-events-none z-0"></div>

        {/* Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 relative z-10">
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="bg-slate-900/60 border border-slate-800 hover:border-indigo-500/30 rounded-[2rem] p-8 overflow-hidden group transition-colors shadow-xl relative mt-2">
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity"><Users className="w-32 h-32 text-indigo-400" /></div>
            <p className="text-indigo-300/80 font-bold tracking-widest uppercase text-xs mb-3 flex items-center"><ShieldAlert className="w-4 h-4 mr-2"/> Valid Decryptions</p>
            <h3 className="text-6xl font-black text-white">{results?.totalVotes || 0}</h3>
          </motion.div>
          
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }} className="bg-slate-900/60 border border-slate-800 hover:border-emerald-500/30 rounded-[2rem] p-8 overflow-hidden group transition-colors shadow-xl relative mt-2">
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity"><Activity className="w-32 h-32 text-emerald-400" /></div>
            <p className="text-emerald-400/80 font-bold tracking-widest uppercase text-xs mb-3 flex items-center"><Activity className="w-4 h-4 mr-2"/> Network Integrity</p>
            <h3 className="text-4xl font-extrabold text-emerald-400 mt-3 flex items-center"><div className="w-3 h-3 rounded-full bg-emerald-400 mr-4 shadow-[0_0_15px_rgba(52,211,153,1)] animate-pulse"></div> PROTECTED</h3>
          </motion.div>

          {/* Tamper Card -> Glows Red if Tampered */}
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} 
            className={`rounded-[2rem] p-8 overflow-hidden group transition-all shadow-xl relative mt-2 ${results?.tamperedCount > 0 ? 'bg-rose-950/40 border border-rose-500/50 shadow-[0_0_30px_rgba(225,29,72,0.15)]' : 'bg-slate-900/60 border border-slate-800'}`}>
            <div className={`absolute top-0 right-0 p-8 transition-opacity ${results?.tamperedCount > 0 ? 'opacity-10' : 'opacity-5 group-hover:opacity-10'}`}><DatabaseZap className={`w-32 h-32 ${results?.tamperedCount > 0 ? 'text-rose-500' : 'text-slate-500'}`} /></div>
            <p className={`font-bold tracking-widest uppercase text-xs mb-3 flex items-center ${results?.tamperedCount > 0 ? 'text-rose-400' : 'text-slate-400'}`}><DatabaseZap className="w-4 h-4 mr-2"/> Isolation Protocol</p>
            <h3 className={`text-6xl font-black ${results?.tamperedCount > 0 ? 'text-rose-500' : 'text-slate-600'}`}>{results?.tamperedCount || 0}</h3>
            {results?.tamperedCount > 0 && <span className="absolute bottom-6 right-8 text-rose-500 font-bold bg-rose-500/10 px-3 py-1 rounded text-xs">MUTATIONS ACTIVE</span>}
          </motion.div>
        </div>

        {/* Dynamic Threat Analysis Area (Only shows if tampering exists) */}
        <AnimatePresence>
          {results?.tamperedLogs?.length > 0 && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="mb-10 relative z-10 w-full overflow-hidden">
               <div className="bg-gradient-to-br from-rose-950 to-slate-900/90 border border-rose-900/50 shadow-[0_0_40px_rgba(225,29,72,0.1)] rounded-[2rem] p-8 relative">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-rose-500/10 rounded-full blur-[80px]"></div>
                  <h3 className="text-2xl font-bold flex items-center text-rose-400 mb-6 drop-shadow-md">
                     <XOctagon className="w-7 h-7 mr-3 text-rose-500" /> Compromised Ledger Assets Dropped
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 relative z-10">
                     {results.tamperedLogs.map((log, i) => (
                       <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.1 }} key={i} className="bg-[#020617]/50 border border-rose-900/60 p-5 rounded-2xl flex items-start space-x-4">
                          <div className="mt-1 w-2.5 h-2.5 bg-rose-500 rounded-full flex-shrink-0 shadow-[0_0_10px_rgba(244,63,94,1)] animate-pulse"></div>
                          <div className="w-full">
                             <p className="font-mono text-[10px] text-rose-200/60 mb-1 flex justify-between">ID MATRIX <span>{log.id.slice(-6)}</span></p>
                             <p className="font-mono text-[11px] text-rose-300 font-bold mb-3 truncate" title={log.id}>{log.id}</p>
                             <div className="inline-block bg-rose-500/20 text-rose-200 text-[10px] font-bold px-3 py-1.5 rounded uppercase tracking-wider border border-rose-500/30">
                               {log.reason}
                             </div>
                             <p className="font-mono text-[10px] text-slate-500 mt-4 text-right">TS: {new Date(log.timestamp).toLocaleTimeString()}</p>
                          </div>
                       </motion.div>
                     ))}
                  </div>
               </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Visualization & Terminal */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10">
          <motion.div initial={{ scale: 0.98, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.3 }} className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-[2rem] p-8 shadow-2xl">
             <h3 className="text-xl font-bold mb-8 flex items-center text-slate-100"><Activity className="w-5 h-5 mr-3 text-indigo-400" /> True Decrypted Tally</h3>
             <div className="h-[300px] w-full">
               {chartData.length > 0 ? (
                 <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={chartData} cx="50%" cy="50%" innerRadius={85} outerRadius={125} paddingAngle={6} dataKey="value" stroke="none">
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} className="drop-shadow-lg" />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '1rem', color: '#fff', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.5)' }} itemStyle={{ color: '#fff', fontWeight: 'bold' }} />
                      <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '13px', color: '#cbd5e1' }} />
                    </PieChart>
                 </ResponsiveContainer>
               ) : (
                 <div className="h-full flex items-center justify-center text-slate-600 font-mono text-sm border-2 border-dashed border-slate-800 rounded-3xl">
                    [ NO VALID BALLOTS DECIPHERED ]
                 </div>
               )}
             </div>
          </motion.div>

          <motion.div initial={{ scale: 0.98, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.4 }} className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-[2rem] p-8 shadow-2xl flex flex-col">
             <h3 className="text-xl font-bold mb-6 flex items-center text-slate-100"><DatabaseZap className="w-5 h-5 mr-3 text-indigo-400" /> Cryptographic Ledger Audit</h3>
             <div className="flex-grow bg-[#050b14] rounded-2xl border border-slate-800/50 p-6 overflow-y-auto font-mono text-[13px] space-y-3 shadow-inner relative min-h-[300px]">
                 <div className="text-emerald-400/80">[{new Date().toLocaleTimeString()}] SYS: Initializing real-time stream...</div>
                 
                 {results?.totalVotes > 0 && <div className="text-indigo-300">[{new Date().toLocaleTimeString()}] SEC: AES-256 decryption completed gracefully. Block contains {results.totalVotes} trusted records.</div>}
                 
                 {results?.tamperedCount > 0 && <div className="text-rose-500/90 font-bold bg-rose-500/10 p-2 rounded border border-rose-500/20">[{new Date().toLocaleTimeString()}] ERR: CRITICAL: HMAC signature matrix rejection! Isolated {results.tamperedCount} corrupted objects.</div>}
                 
                 <div className="text-slate-500/70">[{new Date().toLocaleTimeString()}] SYS: Polling network nodes for updates... <span className="animate-pulse">_</span></div>
             </div>
          </motion.div>
        </div>

      </main>
    </div>
  );
}
