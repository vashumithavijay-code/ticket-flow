import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, Ticket, TrendingUp, DollarSign, RefreshCw, Trash2, Plus, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import API from '../utils/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ totalUsers: 0, totalEvents: 0, totalRevenue: 0, ticketsSold: 0 });
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchData = async () => {
    try {
      const eventRes = await API.get('/events');
      const userRes = await API.get('/auth/users-count');
      
      const allEvents = eventRes.data;
      
      // Calculate Real-Time Revenue and Sales across all tiers
      let revenue = 0;
      let soldCount = 0;

      allEvents.forEach(event => {
        // We look into the seats Map/Object for 'booked' status
        Object.values(event.seats || {}).forEach(seat => {
          if (seat.status === 'booked') {
            revenue += seat.pricePaid || 0;
            soldCount++;
          }
        });
      });

      setEvents(allEvents);
      setStats({
        totalUsers: userRes.data.count || 0,
        totalEvents: allEvents.length,
        totalRevenue: revenue,
        ticketsSold: soldCount
      });
      setLoading(false);
    } catch (err) {
      console.error("Admin Fetch Error:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleRefund = async (eventId, seatId) => {
    if (!window.confirm("Are you sure you want to refund this ticket? The seat will be released immediately.")) return;
    
    try {
      await API.post('/events/refund', { eventId, seatId });
      fetchData(); // Refresh the dashboard data
    } catch (err) {
      alert("Refund failed. Please try again.");
    }
  };

  const handleDeleteEvent = async (id) => {
    if (!window.confirm("Delete this event? All booking data will be lost.")) return;
    try {
      await API.delete(`/events/${id}`);
      fetchData();
    } catch (err) {
      alert("Error deleting event.");
    }
  };

  const statCards = [
    { label: 'Total Users', value: stats.totalUsers, icon: Users, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { label: 'Tickets Sold', value: stats.ticketsSold, icon: Ticket, color: 'text-primary', bg: 'bg-primary/10' },
    { label: 'Total Revenue', value: `$${stats.totalRevenue}`, icon: DollarSign, color: 'text-green-500', bg: 'bg-green-500/10' },
  ];

  if (loading) return <div className="p-20 text-center animate-pulse">Loading Admin Command...</div>;

  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-4xl font-black italic tracking-tighter">ADMIN <span className="text-primary">PANEL</span></h1>
          <p className="text-slate-400">Manage seating rules, prices, and process refunds.</p>
        </div>
        <button 
          onClick={() => navigate('/create-event')}
          className="btn-neon flex items-center gap-2 px-6 py-3 font-bold"
        >
          <Plus size={20} /> Create New Event
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {statCards.map((stat, i) => (
          <motion.div 
            key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            className="glass-card p-6 border-white/5 flex items-center gap-6"
          >
            <div className={`p-4 rounded-2xl ${stat.bg} ${stat.color}`}>
              <stat.icon size={28} />
            </div>
            <div>
              <p className="text-slate-500 text-xs uppercase font-black tracking-widest">{stat.label}</p>
              <p className="text-3xl font-black text-white">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Events & Sales Table */}
      <div className="glass-card overflow-hidden border-white/10">
        <div className="p-6 bg-white/5 border-b border-white/10 flex justify-between items-center">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <TrendingUp size={20} className="text-primary" /> Live Event & Sales Management
          </h2>
          <span className="text-[10px] bg-green-500/20 text-green-500 px-3 py-1 rounded-full border border-green-500/30 font-bold uppercase tracking-widest">
            System Online
          </span>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-white/5 text-slate-500 text-[10px] uppercase font-black tracking-widest">
              <tr>
                <th className="p-5">Event Detail</th>
                <th className="p-5">Tiered Pricing</th>
                <th className="p-5">Sales Status</th>
                <th className="p-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {events.map((event) => {
                const bookedInEvent = Object.entries(event.seats || {}).filter(([_, s]) => s.status === 'booked');
                
                return (
                  <tr key={event._id} className="hover:bg-white/5 transition-colors group">
                    <td className="p-5">
                      <div className="font-bold text-white">{event.title}</div>
                      <div className="text-xs text-slate-500">{event.location}</div>
                    </td>
                    <td className="p-5">
                      <div className="flex gap-2">
                        <span className="text-[9px] px-2 py-1 bg-blue-500/10 text-blue-400 rounded border border-blue-500/20">VIP: ${event.priceTiers?.vip}</span>
                        <span className="text-[9px] px-2 py-1 bg-yellow-500/10 text-yellow-500 rounded border border-yellow-500/20">Gold: ${event.priceTiers?.gold}</span>
                        <span className="text-[9px] px-2 py-1 bg-slate-500/10 text-slate-400 rounded border border-slate-500/20">Silver: ${event.priceTiers?.silver}</span>
                      </div>
                    </td>
                    <td className="p-5">
                      <div className="text-sm font-bold text-green-500">{bookedInEvent.length} Sold</div>
                      <div className="text-[10px] text-slate-500">Max 4 per user</div>
                    </td>
                    <td className="p-5 text-right space-x-2">
                      <button className="p-2 text-slate-500 hover:text-white transition-colors"><RefreshCw size={16} /></button>
                      <button 
                        onClick={() => handleDeleteEvent(event._id)}
                        className="p-2 text-red-500/50 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Specialized Refund Manager Section */}
      <div className="mt-12 mb-10">
        <h2 className="text-2xl font-black mb-6 flex items-center gap-2">
          <RefreshCw className="text-red-500" size={24} /> RECENT BOOKINGS & REFUNDS
        </h2>
        <div className="grid grid-cols-1 gap-4">
          {events.flatMap(event => 
            Object.entries(event.seats || {})
              .filter(([_, data]) => data.status === 'booked')
              .map(([seatId, data]) => (
                <div key={`${event._id}-${seatId}`} className="glass-card p-4 flex justify-between items-center border-white/5">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs 
                      ${data.tier === 'vip' ? 'bg-blue-500/20 text-blue-400' : 
                        data.tier === 'gold' ? 'bg-yellow-500/20 text-yellow-500' : 
                        'bg-slate-500/20 text-slate-400'}`}>
                      {seatId}
                    </div>
                    <div>
                      <p className="text-sm font-bold">{data.userEmail || "Anonymous User"}</p>
                      <p className="text-[10px] text-slate-500 uppercase tracking-tighter">{event.title} • {data.tier} Tier</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <span className="font-mono text-green-500 font-bold">${data.pricePaid}</span>
                    <button 
                      onClick={() => handleRefund(event._id, seatId)}
                      className="px-4 py-2 text-xs font-bold bg-red-500/10 text-red-500 border border-red-500/20 rounded-lg hover:bg-red-500 hover:text-white transition-all"
                    >
                      Process Refund
                    </button>
                  </div>
                </div>
              ))
          ).slice(0, 10)} 
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;