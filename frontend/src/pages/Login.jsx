import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, User, ArrowRight, ShieldCheck, Loader2, UserCircle, Briefcase } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import API from '../utils/api';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'user' });
  const navigate = useNavigate();

  const handleInputChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const endpoint = isLogin ? '/auth/login' : '/auth/register';
      const { data } = await API.post(endpoint, formData);
      
      // Store complete profile including role
      localStorage.setItem('profile', JSON.stringify(data));
      
      // Strict role-based redirection
      if (data.role === 'admin') {
        navigate('/admin-dashboard');
      } else {
        navigate('/events');
      }
    } catch (err) {
      alert(err.response?.data?.message || "Authentication failed. Check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden bg-[#020617]">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 blur-[100px] rounded-full animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-blue-600/10 blur-[100px] rounded-full" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }} 
        animate={{ opacity: 1, scale: 1 }} 
        className="glass-card w-full max-w-md p-10 z-10 border-white/10 shadow-2xl"
      >
        <div className="text-center mb-10">
          <div className="inline-flex p-4 rounded-2xl bg-primary/10 mb-4">
            <ShieldCheck className="text-primary" size={40} />
          </div>
          <h2 className="text-4xl font-black italic tracking-tighter text-white">
            {isLogin ? 'WELCOME BACK' : 'JOIN THE FLOW'}
          </h2>
          <p className="text-slate-500 text-sm mt-2 font-medium">
            {isLogin ? 'Enter your credentials to access the network' : 'Create an account to start booking experiences'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <AnimatePresence mode='wait'>
            {!isLogin && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }} 
                animate={{ opacity: 1, height: 'auto' }} 
                exit={{ opacity: 0, height: 0 }}
                className="relative"
              >
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input 
                  name="name" placeholder="Full Name" required 
                  onChange={handleInputChange} 
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-white outline-none focus:border-primary transition-all shadow-inner" 
                />
              </motion.div>
            )}
          </AnimatePresence>

          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input 
              name="email" type="email" placeholder="Email Address" required 
              onChange={handleInputChange} 
              className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-white outline-none focus:border-primary transition-all shadow-inner" 
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input 
              name="password" type="password" placeholder="Password" required 
              onChange={handleInputChange} 
              className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-white outline-none focus:border-primary transition-all shadow-inner" 
            />
          </div>

          {!isLogin && (
            <div className="space-y-3">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Select Access Level</label>
              <div className="flex gap-3">
                <button 
                  type="button" 
                  onClick={() => setFormData({...formData, role: 'user'})} 
                  className={`flex-1 py-3 px-4 rounded-xl border flex items-center justify-center gap-2 transition-all font-bold text-xs ${formData.role === 'user' ? 'border-primary bg-primary/10 text-primary shadow-lg shadow-primary/5' : 'border-white/5 bg-white/5 text-slate-500 hover:bg-white/10'}`}
                >
                  <UserCircle size={16} /> Customer
                </button>
                <button 
                  type="button" 
                  onClick={() => setFormData({...formData, role: 'admin'})} 
                  className={`flex-1 py-3 px-4 rounded-xl border flex items-center justify-center gap-2 transition-all font-bold text-xs ${formData.role === 'admin' ? 'border-primary bg-primary/10 text-primary shadow-lg shadow-primary/5' : 'border-white/5 bg-white/5 text-slate-500 hover:bg-white/10'}`}
                >
                  <Briefcase size={16} /> Admin
                </button>
              </div>
            </div>
          )}

          <button 
            type="submit" 
            disabled={loading}
            className="btn-neon w-full py-4 mt-4 flex items-center justify-center gap-2 font-black uppercase tracking-widest text-sm disabled:opacity-50"
          >
            {loading ? <Loader2 className="animate-spin" /> : (
              <>
                {isLogin ? 'Authorize Entry' : 'Create Account'} 
                <ArrowRight size={18} className="ml-1" />
              </>
            )}
          </button>
        </form>

        <div className="mt-8 text-center">
          <button 
            onClick={() => setIsLogin(!isLogin)} 
            className="text-slate-500 text-xs font-bold uppercase tracking-tighter hover:text-primary transition-all"
          >
            {isLogin ? "No access key? Register here" : "Return to secure login"}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;