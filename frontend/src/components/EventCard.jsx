import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Ticket } from 'lucide-react';

const EventCard = ({ event, onClick }) => {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="glass-card group overflow-hidden cursor-pointer"
      onClick={onClick}
    >
      {/* Banner Image Placeholder with Gradient Overlay */}
      <div className="relative h-48 w-full bg-gradient-to-t from-dark-bg to-primary/20 overflow-hidden">
        <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-all duration-500" />
        <div className="absolute top-4 right-4 bg-primary px-3 py-1 rounded-full text-xs font-bold shadow-lg">
          Live Now
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
          {event.title}
        </h3>
        
        <div className="space-y-2 mb-6">
          <div className="flex items-center gap-2 text-slate-400 text-sm">
            <Calendar size={14} className="text-secondary" />
            <span>{new Date(event.date).toDateString()}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-400 text-sm">
            <MapPin size={14} className="text-secondary" />
            <span>{event.location}</span>
          </div>
        </div>

        <div className="flex justify-between items-center pt-4 border-t border-white/5">
          <div className="flex items-center gap-1">
            <Ticket size={16} className="text-accent" />
            <span className="text-xs text-slate-500 uppercase font-bold tracking-widest">Starts From</span>
          </div>
          <p className="text-lg font-black text-white">${event.sections[0]?.price || '49'}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default EventCard;