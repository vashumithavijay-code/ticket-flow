import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, Music, Film, Trophy, ArrowRight, Ticket, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import API from '../utils/api';

const Events = () => {
  const [events, setEvents] = useState([]);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const { data } = await API.get('/events');
        setEvents(data);
      } catch (err) { console.error(err); } 
      finally { setLoading(false); }
    };
    fetchEvents();
  }, []);

  const categories = [
    { id: 'all', label: 'All Events', icon: Ticket },
    { id: 'concert', label: 'Concerts', icon: Music },
    { id: 'movie', label: 'Movies', icon: Film },
    { id: 'match', label: 'Matches', icon: Trophy },
  ];

  // STRICT FILTERING LOGIC
  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase());
    if (filter === 'all') return matchesSearch;
    // Strict comparison ensures no overlap
    return matchesSearch && (event.category || "").toLowerCase() === filter.toLowerCase();
  });

  if (loading) return <div className="flex items-center justify-center min-h-screen text-primary"><Sparkles className="animate-spin" size={40} /></div>;

  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12 pt-10">
        <h1 className="text-5xl font-black italic tracking-tighter uppercase">Discover <span className="text-primary">Live</span></h1>
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
          <input type="text" placeholder="Search..." onChange={(e) => setSearchTerm(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:border-primary outline-none" />
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mb-12">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setFilter(cat.id)}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all border ${
              filter === cat.id ? 'bg-primary border-primary text-black' : 'bg-white/5 border-white/10 text-slate-400'
            }`}
          >
            <cat.icon size={14} /> {cat.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode='popLayout'>
          {filteredEvents.map((event) => (
            <motion.div layout key={event._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="glass-card group hover:border-primary/40 transition-all">
              <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-white/5 rounded-2xl text-primary group-hover:bg-primary group-hover:text-black transition-all">
                    {/* Dynamic Icon Logic */}
                    {event.category === 'movie' ? <Film size={22} /> : 
                     event.category === 'match' ? <Trophy size={22} /> : <Music size={22} />}
                  </div>
                  <div className="text-right font-black uppercase">
                    <span className="block text-[10px] text-slate-500">{new Date(event.date).toLocaleDateString()}</span>
                    <span className="text-[9px] text-primary">{event.category}</span>
                  </div>
                </div>
                <h3 className="text-2xl font-black mb-4 uppercase italic text-white group-hover:text-primary transition-colors">{event.title}</h3>
                <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase mb-8">
                  <MapPin size={14} className="text-primary" /> {event.location}
                </div>
                <button onClick={() => navigate(`/book/${event._id}`)} className="w-full py-4 bg-white/5 border border-white/10 rounded-2xl font-black text-[10px] uppercase group-hover:bg-primary group-hover:text-black transition-all">
                  Get Tickets
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Events;