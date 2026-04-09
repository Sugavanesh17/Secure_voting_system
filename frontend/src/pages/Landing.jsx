import { Link } from 'react-router-dom';
import { ShieldCheck, Lock, Fingerprint, Database, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Landing() {
  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans overflow-hidden relative">
      {/* Dynamic Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/30 via-slate-950 to-slate-950 z-0"></div>
      <div className="absolute top-0 w-full h-[500px] bg-gradient-to-b from-blue-600/10 to-transparent blur-3xl rounded-full translate-y-[-50%] pointer-events-none z-0"></div>
      
      {/* Navbar */}
      <nav className="relative z-10 flex justify-between items-center py-6 px-8 max-w-7xl mx-auto">
        <div className="flex items-center space-x-3">
           <div className="p-2 bg-blue-600/20 rounded-xl border border-blue-500/30">
              <ShieldCheck className="w-7 h-7 text-blue-500" />
           </div>
           <span className="text-2xl font-extrabold tracking-tight">SECUREVOTE<span className="text-blue-500">91</span></span>
        </div>
        <div className="flex items-center space-x-6">
          <Link to="/login" className="text-gray-300 hover:text-white transition-colors font-medium">Log In</Link>
          <Link to="/register" className="bg-white/10 hover:bg-white/20 border border-white/10 text-white px-6 py-2.5 rounded-full font-medium transition-all backdrop-blur-md">Admin Access</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 flex flex-col items-center justify-center px-4 mt-24 text-center max-w-5xl mx-auto pb-20">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut" }}>
          <div className="inline-flex items-center space-x-2 bg-blue-900/20 border border-blue-500/30 px-5 py-2 rounded-full mb-8 text-blue-400 text-sm font-semibold backdrop-blur-sm shadow-[0_0_20px_rgba(37,99,235,0.15)]">
            <span className="relative flex h-2 w-2 mr-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            AES-256 Military-Grade Encryption Stack
          </div>
          
          <h1 className="text-6xl md:text-8xl font-extrabold mb-8 leading-[1.1] tracking-tight">
            The Future of <br/> 
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 drop-shadow-sm">
               Uncompromised
            </span> Voting.
          </h1>
          
          <p className="text-gray-400 text-lg md:text-2xl mb-12 max-w-3xl mx-auto leading-relaxed font-light">
            Eliminate election fraud natively. We guarantee absolute voter anonymity, end-to-end payload encryption, and real-time HMAC tamper detection integrated at the database level.
          </p>
          
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 justify-center">
            <Link to="/register" className="bg-blue-600 hover:bg-blue-500 text-white px-10 py-4 rounded-full font-bold transition-all shadow-[0_0_30px_rgba(37,99,235,0.4)] hover:shadow-[0_0_40px_rgba(37,99,235,0.6)] flex items-center justify-center group text-lg">
              Initialize Secure Ballot <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </motion.div>

        {/* Feature Cards Showcase */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-32 text-left w-full relative">
          
          <div className="absolute inset-x-0 -top-16 h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent"></div>

          <div className="bg-slate-900/50 backdrop-blur-md p-8 rounded-3xl border border-slate-800 hover:border-slate-700 hover:bg-slate-800/80 transition-all group shadow-xl">
            <div className="bg-slate-950 p-4 rounded-2xl inline-block mb-6 border border-slate-800 group-hover:border-blue-500/50 transition-colors">
               <Lock className="w-8 h-8 text-blue-400" />
            </div>
            <h3 className="text-2xl font-bold mb-3 text-gray-100 group-hover:text-blue-400 transition-colors">AES Confidentiality</h3>
            <p className="text-gray-400 leading-relaxed font-light">Your actual ballot choice is mathematically warped into an illegible cipher using state-of-the-art symmetric encryption before it validates in the system.</p>
          </div>
          
          <div className="bg-slate-900/50 backdrop-blur-md p-8 rounded-3xl border border-slate-800 hover:border-slate-700 hover:bg-slate-800/80 transition-all group shadow-xl">
            <div className="bg-slate-950 p-4 rounded-2xl inline-block mb-6 border border-slate-800 group-hover:border-emerald-500/50 transition-colors">
               <Database className="w-8 h-8 text-emerald-400" />
            </div>
            <h3 className="text-2xl font-bold mb-3 text-gray-100 group-hover:text-emerald-400 transition-colors">Decoupled Anonymity</h3>
            <p className="text-gray-400 leading-relaxed font-light">To ensure zero traceability, user profiles are entirely stripped from voting records. The system records your authorization token natively, but not the payload.</p>
          </div>
          
          <div className="bg-slate-900/50 backdrop-blur-md p-8 rounded-3xl border border-slate-800 hover:border-slate-700 hover:bg-slate-800/80 transition-all group shadow-xl">
             <div className="bg-slate-950 p-4 rounded-2xl inline-block mb-6 border border-slate-800 group-hover:border-red-500/50 transition-colors">
               <Fingerprint className="w-8 h-8 text-red-400" />
            </div>
            <h3 className="text-2xl font-bold mb-3 text-gray-100 group-hover:text-red-400 transition-colors">Tamper Detection</h3>
            <p className="text-gray-400 leading-relaxed font-light">Every vote is cryptographically sealed with a SHA-256 hash. Any manual database injection immediately invalidates the affected ballot.</p>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
