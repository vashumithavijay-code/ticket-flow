import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Ticket, Calendar, MapPin, Bell, ChevronRight, Download, QrCode } from 'lucide-react';
import API from '../utils/api';

const MyTickets = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('profile'));

  useEffect(() => {
    const fetchMyTickets = async () => {
      try {
        // This endpoint filters the events to find seats owned by this user's email
        const { data } = await API.get(`/events`);
        
        const myPasses = [];
        data.forEach(event => {
          Object.entries(event.seats || {}).forEach(([seatId, details]) => {
            if (details.userEmail === user.email) {
              myPasses.push({
                ...details,
                seatId,
                eventTitle: event.title,
                eventDate: event.date,
                location: event.location,
                eventId: event._id
              });
            }
          });
        });
        setBookings(myPasses);
      } catch (err) {
        console.error("Error fetching tickets");
      } finally {
        setLoading(false);
      }
    };
    fetchMyTickets();
  }, [user.email]);

  if (loading) return <div className="p-20 text-center animate-pulse text-slate-500">Retrieving secure passes...</div>;

  return (
    <div className="max-w-4xl mx-auto px-6">
      <div className="mb-10">
        <h1 className="text-4xl font-black italic tracking-tighter uppercase">My <span className="text-primary">Passes</span></h1>
        <p className="text-slate-400 text-sm font-medium">Your verified entry keys and event notifications.</p>
      </div>

      {/* Notification Center */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-primary/5 border border-primary/20 p-5 rounded-2xl mb-12 flex items-start gap-4"
      >
        <div className="p-2 bg-primary/20 rounded-lg text-primary">
          <Bell size={20} className="animate-swing" />
        </div>
        <div>
          <h4 className="text-sm font-bold text-white">System Update</h4>
          <p className="text-xs text-slate-400 mt-1 leading-relaxed">
            Your tickets are stored in the decentralized network. Please present the digital QR code at the venue gate for instant verification.
          </p>
        </div>
      </motion.div>

      {/* Tickets List */}
      <div className="space-y-6">
        {bookings.length > 0 ? (
          bookings.map((ticket, index) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              key={`${ticket.eventId}-${ticket.seatId}`}
              className="glass-card group hover:border-primary/30 transition-all overflow-hidden flex flex-col md:flex-row"
            >
              {/* Ticket Left Side (Info) */}
              <div className="p-6 flex-grow border-b md:border-b-0 md:border-r border-dashed border-white/10">
                <div className="flex justify-between items-start mb-4">
                  <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest ${
                    ticket.tier === 'vip' ? 'bg-primary/20 text-primary' : 
                    ticket.tier === 'gold' ? 'bg-yellow-500/20 text-yellow-500' : 'bg-slate-500/20 text-slate-400'
                  }`}>
                    {ticket.tier} Access
                  </span>
                  <div className="text-right">
                    <p className="text-[10px] text-slate-500 font-bold uppercase">Seat Number</p>
                    <p className="text-xl font-black text-white">{ticket.seatId}</p>
                  </div>
                </div>

                <h3 className="text-2xl font-black mb-4 group-hover:text-primary transition-colors">{ticket.eventTitle}</h3>
                
                <div className="flex flex-wrap gap-6">
                  <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase">
                    <Calendar size={14} className="text-primary" /> {new Date(ticket.eventDate).toLocaleDateString()}
                  </div>
                  <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase">
                    <MapPin size={14} className="text-primary" /> {ticket.location}
                  </div>
                </div>
              </div>

              {/* Ticket Right Side (Action/QR) */}
              <div className="p-6 md:w-48 bg-white/5 flex flex-col justify-center items-center gap-4">
                <div className="p-3 bg-white text-black rounded-xl">
                  <QrCode size={64} />
                </div>
                <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-white transition-colors">
                  <Download size={14} /> Download PDF
                </button>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="text-center py-20 bg-white/5 rounded-3xl border border-dashed border-white/10">
            <Ticket className="mx-auto text-slate-700 mb-4" size={48} />
            <p className="text-slate-500 font-bold uppercase tracking-widest">No active passes found</p>
            <button 
              onClick={() => navigate('/events')}
              className="mt-4 text-primary text-xs font-black uppercase hover:underline"
            >
              Browse Events
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyTickets;