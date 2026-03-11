import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, FileText, ArrowLeft, Loader2, CheckCircle, Shield, Users, Ticket, Film, Trophy, Music } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import API from '../utils/api';

const CreateEvent = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'concert', 
    date: '',
    location: '',
    priceTiers: { vip: 200, gold: 150, silver: 100 },
    maxTicketsPerUser: 4 
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleTierChange = (tier, price) => {
    setFormData({
      ...formData,
      priceTiers: { ...formData.priceTiers, [tier]: Number(price) }
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await API.post('/events', formData);
      setSuccess(true);
      setTimeout(() => navigate('/admin-dashboard'), 2000);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to create event");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6">
      <button onClick={() => navigate('/admin-dashboard')} className="flex items-center gap-2 text-slate-400 hover:text-white mb-8 transition-colors group">
        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Back to Dashboard
      </button>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-8 border-white/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
          <Ticket size={120} className="rotate-12 text-primary" />
        </div>

        <div className="mb-8 relative z-10">
          <h1 className="text-3xl font-black italic uppercase tracking-tighter">Initialize <span className="text-primary">New Event</span></h1>
        </div>

        {success ? (
          <div className="flex flex-col items-center justify-center py-10 text-center">
            <CheckCircle size={60} className="text-green-500 mb-4 animate-bounce" />
            <h2 className="text-2xl font-bold italic uppercase">Deployed to Network</h2>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
            {/* Category Selection Logic Restored to Old UI */}
            <div className="space-y-3">
              <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Event Category</label>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { id: 'concert', label: 'Concert', icon: Music },
                  { id: 'movie', label: 'Movie', icon: Film },
                  { id: 'match', label: 'Match', icon: Trophy }
                ].map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setFormData({ ...formData, category: cat.id })}
                    className={`flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all ${
                      formData.category === cat.id 
                      ? 'border-primary bg-primary/10 text-primary scale-105 shadow-lg shadow-primary/20' 
                      : 'border-white/5 bg-white/5 text-slate-500 hover:bg-white/10'
                    }`}
                  >
                    <cat.icon size={24} />
                    <span className="text-[10px] font-bold uppercase tracking-widest">{cat.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Title</label>
                <div className="relative">
                  <FileText className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                  <input required name="title" onChange={handleChange} className="input-style pl-10" placeholder="e.g. World Cup Final" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Date</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                  <input required type="date" name="date" onChange={handleChange} className="input-style pl-10 text-slate-300" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Location</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                  <input required name="location" onChange={handleChange} className="input-style pl-10" placeholder="Stadium" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Max Tickets</label>
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                  <input required type="number" name="maxTicketsPerUser" defaultValue="4" onChange={handleChange} className="input-style pl-10" />
                </div>
              </div>
            </div>

            <div className="bg-[#0f172a] p-6 rounded-2xl border border-white/5">
              <div className="grid grid-cols-3 gap-6 text-center">
                {['vip', 'gold', 'silver'].map(tier => (
                  <div key={tier} className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase">{tier}</label>
                    <input type="number" placeholder="Price" onChange={(e) => handleTierChange(tier, e.target.value)} className="input-style text-center" />
                  </div>
                ))}
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-neon w-full py-4 font-black uppercase tracking-widest text-lg">
              {loading ? <Loader2 className="animate-spin mx-auto" /> : "Launch Event"}
            </button>
          </form>
        )}
      </motion.div>
    </div>
  );
};

export default CreateEvent;