import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Download, Sparkles } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { useNavigate } from 'react-router-dom'; // Added for navigation

const BookingSuccess = ({ details, onClose }) => {
  const ticketRef = useRef();
  const navigate = useNavigate(); // Initialize navigation

  const handleDownload = async () => {
    const element = ticketRef.current;
    const canvas = await html2canvas(element, {
      scale: 2,
      backgroundColor: '#0a0a0c',
      useCORS: true
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgWidth = 190; 
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    pdf.addImage(imgData, 'PNG', 10, 10, imgWidth, imgHeight);
    pdf.save(`Ticket-${details.eventName.replace(/\s+/g, '-')}.pdf`);
  };

  // Added logic to redirect home
  const handleFinish = () => {
    if (onClose) onClose(); // Run the close modal logic if passed
    navigate('/events'); // Change '/events' to '/' if your home is the root
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-6"
    >
      {/* --- HIDDEN TICKET TEMPLATE --- */}
      <div style={{ position: 'absolute', top: '-9999px', left: '-9999px' }}>
        <div ref={ticketRef} className="w-[600px] bg-[#0a0a0c] text-white p-12 border-[4px] border-primary rounded-[40px] font-sans">
          <div className="flex justify-between items-start border-b border-white/10 pb-8 mb-8">
            <div>
              <h1 className="text-5xl font-black italic uppercase tracking-tighter text-white">OFFICIAL <span className="text-primary">PASS</span></h1>
              <p className="text-slate-500 font-bold uppercase tracking-[0.3em] text-[10px] mt-2 text-left">Industrial Ticketing Network</p>
            </div>
            <div className="bg-primary text-black px-4 py-1 rounded-full text-[10px] font-black uppercase italic">Verified</div>
          </div>

          <div className="space-y-8 mb-10 text-left">
            <div>
              <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest block mb-1">Event</label>
              <h2 className="text-3xl font-black uppercase italic text-white">{details.eventName}</h2>
            </div>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest block mb-1">Seats Assigned</label>
                <p className="font-bold text-xl text-primary">{details.seats.join(', ')}</p>
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest block mb-1">Total Paid</label>
                <p className="font-bold text-xl text-white">${details.total}</p>
              </div>
            </div>
          </div>

          <div className="flex justify-between items-center bg-white/5 p-6 rounded-3xl border border-white/5">
            <div className="text-left">
              <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest block mb-1">Security Hash</label>
              <p className="text-[10px] font-mono text-slate-400 break-all w-64 uppercase">{Math.random().toString(36).substring(2, 15)}</p>
            </div>
            <div className="bg-white p-2 rounded-xl">
               <img src={`https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${details.eventName}`} alt="QR" className="w-16 h-16" />
            </div>
          </div>
        </div>
      </div>

      {/* --- VISIBLE SUCCESS MODAL --- */}
      <motion.div 
        initial={{ scale: 0.8, y: 50 }} animate={{ scale: 1, y: 0 }}
        className="glass-card max-w-sm w-full overflow-hidden border-primary/50"
      >
        <div className="bg-primary p-6 text-center">
          <CheckCircle className="mx-auto text-white mb-2" size={48} />
          <h2 className="text-2xl font-bold text-white uppercase italic tracking-tighter">Confirmed!</h2>
        </div>
        
        <div className="p-8 space-y-6 text-center">
          <div>
            <p className="text-slate-400 text-xs uppercase tracking-widest">Event Authorized</p>
            <p className="text-xl font-bold text-white uppercase italic">{details.eventName}</p>
          </div>
          
          <div className="flex justify-around border-y border-white/10 py-4 bg-white/5 rounded-2xl">
            <div>
              <p className="text-slate-400 text-[10px] uppercase font-black mb-1">Seats</p>
              <p className="font-mono text-primary font-bold">{details.seats.join(', ')}</p>
            </div>
            <div className="w-[1px] bg-white/10" />
            <div>
              <p className="text-slate-400 text-[10px] uppercase font-black mb-1">Payment</p>
              <p className="font-bold text-white">${details.total}</p>
            </div>
          </div>

          <div className="flex gap-4">
            <button 
              onClick={handleDownload}
              className="flex-1 bg-white/5 hover:bg-white/10 p-4 rounded-2xl flex items-center justify-center gap-2 transition-all border border-white/10 text-xs font-black uppercase tracking-widest text-white"
            >
              <Download size={18} className="text-primary" /> Save PDF
            </button>
            <button 
              onClick={handleFinish} 
              className="flex-1 btn-neon p-4 rounded-2xl text-xs font-black uppercase tracking-widest"
            >
              Done
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default BookingSuccess;