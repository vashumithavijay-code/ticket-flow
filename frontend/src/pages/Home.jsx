import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, User, Ticket } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center p-6 bg-[#020617]">
      {/* Dynamic Background Glows */}
      <div className="bg-glow" />
      
      {/* Floating Ticket Icon for extra flair */}
      <motion.div 
        animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-10 right-10 text-primary/20"
      >
        <Ticket size={120} />
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center z-10 mb-16"
      >
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          className="inline-block px-4 py-1.5 mb-6 border border-primary/30 rounded-full bg-primary/10 text-primary text-sm font-medium backdrop-blur-md"
        >
          v1.0 Distributed Architecture
        </motion.div>
        
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-white">
          TICKET<span className="text-primary drop-shadow-[0_0_15px_rgba(99,102,241,0.5)]">FLOW</span>
        </h1>
        <p className="text-slate-400 text-lg md:text-xl mt-6 max-w-2xl mx-auto leading-relaxed">
          The next generation of event booking. Built with <span className="text-white font-semibold">Redis-locking</span> technology to ensure you never lose your seat.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8 w-full max-w-5xl z-10">
        <RoleCard 
          title="Admin Portal" 
          icon={<ShieldCheck size={48} />} 
          desc="Full control over events. Manage CRUD operations, design seating charts, and view real-time revenue analytics."
          onBtnClick={() => navigate('/login')}
          borderColor="hover:border-primary/50"
        />
        <RoleCard 
          title="User Portal" 
          icon={<User size={48} />} 
          desc="Find your next experience. Real-time seat selection with high-concurrency protection and instant ticket generation."
          onBtnClick={() => navigate('/login')}
          borderColor="hover:border-secondary/50"
        />
      </div>

      {/* Footer Decoration */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 text-slate-500 text-sm font-mono"
      >
        [ SECURE SOCKETS ACTIVE // REDIS INSTANCE CONNECTED ]
      </motion.div>
    </div>
  );
};

const RoleCard = ({ title, icon, desc, onBtnClick, borderColor }) => (
  <motion.div 
    whileHover={{ y: -12, scale: 1.02 }}
    className={`glass-card p-10 flex flex-col items-center text-center group cursor-pointer ${borderColor}`}
  >
    <div className="mb-6 p-5 rounded-2xl bg-white/5 text-primary group-hover:text-secondary group-hover:bg-white/10 transition-all duration-500 shadow-xl">
      {icon}
    </div>
    <h2 className="text-3xl font-bold mb-4 text-white">{title}</h2>
    <p className="text-slate-400 leading-relaxed mb-8 h-20">
      {desc}
    </p>
    <button 
      onClick={(e) => {
        e.stopPropagation(); // Prevents card-click interference
        onBtnClick();
      }} 
      className="btn-neon w-full active:scale-95 transition-transform"
    >
      Get Started
    </button>
  </motion.div>
);

export default Home;