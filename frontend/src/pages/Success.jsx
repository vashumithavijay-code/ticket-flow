import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Ticket, ArrowRight, Download, Home, Bell } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Success = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-2xl mx-auto px-6 text-center">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card p-10 border-primary/20 relative overflow-hidden"
      >
        {/* Decorative Background Elements */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 blur-3xl rounded-full" />
        
        <div className="relative z-10 flex flex-col items-center">
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", damping: 12, stiffness: 200, delay: 0.2 }}
            className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mb-6 border border-green-500/30"
          >
            <CheckCircle size={40} className="text-green-500" />
          </motion.div>

          <h1 className="text-4xl font-black italic uppercase tracking-tighter mb-2">Booking <span className="text-primary">Confirmed</span></h1>
          <p className="text-slate-400 font-medium mb-8">Your seats have been secured in the network. A confirmation has been sent to your registered email.</p>

          {/* Ticket Visual Stub */}
          <div className="w-full bg-[#0f172a] rounded-3xl border border-white/5 overflow-hidden mb-10 text-left">
            <div className="p-6 border-b border-dashed border-white/10 relative">
              <div className="absolute -bottom-3 -left-3 w-6 h-6 bg-[#020617] rounded-full border border-white/5" />
              <div className="absolute -bottom-3 -right-3 w-6 h-6 bg-[#020617] rounded-full border border-white/5" />
              <p className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mb-1">Transaction Verified</p>
              <h3 className="text-xl font-bold text-white">Digital Pass Active</h3>
            </div>
            <div className="p-6 bg-white/5 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/10 rounded-xl">
                  <Ticket className="text-primary" size={24} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-bold uppercase">Ticket Status</p>
                  <p className="text-sm text-white font-black">Ready for Entry</p>
                </div>
              </div>
              <button className="p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-colors">
                <Download size={20} className="text-slate-400" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
            <button 
              onClick={() => navigate('/tickets')}
              className="btn-neon py-4 flex items-center justify-center gap-2 font-black uppercase tracking-widest text-xs"
            >
              <Ticket size={18} /> View My Passes
            </button>
            <button 
              onClick={() => navigate('/events')}
              className="bg-white/5 border border-white/10 hover:bg-white/10 py-4 rounded-2xl flex items-center justify-center gap-2 font-black uppercase tracking-widest text-xs transition-all"
            >
              <Home size={18} /> Back to Home
            </button>
          </div>
        </div>
      </motion.div>

      {/* Notification Teaser */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-8 flex items-center justify-center gap-3 text-slate-500 text-sm font-medium"
      >
        <Bell size={16} className="text-primary animate-swing" />
        We'll notify you 24 hours before the event starts.
      </motion.div>
    </div>
  );
};

export default Success;