import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Armchair, ChevronLeft, CreditCard, ShieldCheck, Info } from 'lucide-react';
import API from '../utils/api';

const SeatSelection = () => {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('profile'));

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const { data } = await API.get(`/events/${eventId}`);
        setEvent(data);
      } catch (err) {
        console.error("Error fetching event layout");
      } finally {
        setLoading(false);
      }
    };
    fetchEvent();
  }, [eventId]);

  const handleSeatClick = (seatId, tier) => {
    if (event.seats?.[seatId]?.status === 'booked') return;

    if (selectedSeats.find(s => s.seatId === seatId)) {
      setSelectedSeats(selectedSeats.filter(s => s.seatId !== seatId));
    } else {
      // Enforce Scalping Prevention Rule
      if (selectedSeats.length >= event.maxTicketsPerUser) {
        alert(`Safety Rule: You can only book a maximum of ${event.maxTicketsPerUser} seats.`);
        return;
      }
      setSelectedSeats([...selectedSeats, { seatId, tier }]);
    }
  };

  const calculateTotal = () => {
    return selectedSeats.reduce((acc, seat) => acc + event.priceTiers[seat.tier], 0);
  };

  const handleBooking = async () => {
    try {
      await API.post('/events/book', {
        eventId,
        selectedSeats,
        userEmail: user.email
      });
      navigate('/success');
    } catch (err) {
      alert(err.response?.data?.message || "Booking failed.");
    }
  };

  if (loading) return <div className="p-20 text-center animate-pulse">Synchronizing Seating Map...</div>;

  return (
    <div className="max-w-6xl mx-auto px-6">
      <button onClick={() => navigate('/events')} className="flex items-center gap-2 text-slate-400 hover:text-white mb-8 transition-colors">
        <ChevronLeft size={20} /> Back to Events
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Side: Seat Map */}
        <div className="lg:col-span-2 space-y-12">
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-black italic uppercase">{event.title}</h1>
            <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden relative">
              <div className="absolute inset-0 bg-primary opacity-20 blur-sm" />
              <p className="text-[10px] text-slate-500 font-bold tracking-[0.5em] mt-4">STAGE / SCREEN</p>
            </div>
          </div>

          {/* Seating Grid */}
          <div className="space-y-8">
            {['vip', 'gold', 'silver'].map((tier) => (
              <div key={tier} className="space-y-3">
                <div className="flex items-center justify-between px-2">
                  <span className={`text-[10px] font-black uppercase tracking-widest ${
                    tier === 'vip' ? 'text-primary' : tier === 'gold' ? 'text-yellow-500' : 'text-slate-400'
                  }`}>{tier} SECTION — ${event.priceTiers[tier]}</span>
                </div>
                <div className="grid grid-cols-8 sm:grid-cols-10 gap-3">
                  {Array.from({ length: tier === 'vip' ? 10 : 20 }).map((_, i) => {
                    const seatId = `${tier[0].toUpperCase()}${i + 1}`;
                    const isSelected = selectedSeats.find(s => s.seatId === seatId);
                    const isBooked = event.seats?.[seatId]?.status === 'booked';

                    return (
                      <button
                        key={seatId}
                        disabled={isBooked}
                        onClick={() => handleSeatClick(seatId, tier)}
                        className={`p-2 rounded-lg transition-all flex flex-col items-center gap-1 border ${
                          isBooked ? 'bg-white/5 border-transparent text-slate-700 cursor-not-allowed' :
                          isSelected ? 'bg-primary border-primary text-black scale-110 shadow-lg shadow-primary/20' :
                          'bg-white/5 border-white/10 text-slate-400 hover:border-white/30'
                        }`}
                      >
                        <Armchair size={18} />
                        <span className="text-[8px] font-bold">{seatId}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Checkout Card */}
        <div className="space-y-6">
          <div className="glass-card p-6 border-white/10 sticky top-28">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <CreditCard className="text-primary" /> Order Summary
            </h2>
            
            <div className="space-y-4 mb-8">
              {selectedSeats.length > 0 ? (
                selectedSeats.map(seat => (
                  <div key={seat.seatId} className="flex justify-between items-center bg-white/5 p-3 rounded-xl border border-white/5">
                    <div>
                      <p className="text-sm font-bold uppercase">{seat.seatId}</p>
                      <p className="text-[10px] text-slate-500 uppercase">{seat.tier} Tier</p>
                    </div>
                    <span className="font-mono text-primary">${event.priceTiers[seat.tier]}</span>
                  </div>
                ))
              ) : (
                <div className="py-10 text-center border border-dashed border-white/10 rounded-2xl">
                  <p className="text-slate-500 text-xs font-bold uppercase">No seats selected</p>
                </div>
              )}
            </div>

            <div className="border-t border-white/10 pt-6 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-slate-400 text-sm font-bold uppercase">Total Amount</span>
                <span className="text-2xl font-black text-white">${calculateTotal()}</span>
              </div>
              
              <div className="bg-blue-500/10 border border-blue-500/20 p-3 rounded-xl flex gap-3">
                <Info size={16} className="text-blue-400 shrink-0" />
                <p className="text-[10px] text-blue-300 leading-relaxed font-medium">
                  Scalping Prevention Active: You can buy up to {event.maxTicketsPerUser} tickets per account.
                </p>
              </div>

              <button
                disabled={selectedSeats.length === 0}
                onClick={handleBooking}
                className="btn-neon w-full py-4 font-black uppercase tracking-widest text-sm disabled:opacity-20 flex items-center justify-center gap-2"
              >
                <ShieldCheck size={20} /> Secure Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeatSelection;