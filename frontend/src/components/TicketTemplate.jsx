import React from 'react';

// Use 'forwardRef' so the parent component can point the PDF tool at this div
const TicketTemplate = React.forwardRef(({ event, user, ticketId }, ref) => {
  return (
    <div style={{ position: 'absolute', top: '-9999px', left: '-9999px' }}>
      <div 
        ref={ref}
        className="w-[650px] bg-[#050505] text-white p-12 border-[3px] border-primary rounded-[50px] relative font-sans"
      >
        {/* Neon Glow Effect */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary opacity-5 blur-[120px] rounded-full"></div>

        {/* Header Section */}
        <div className="flex justify-between items-start border-b-2 border-white/5 pb-10 mb-10">
          <div>
            <h1 className="text-5xl font-black italic uppercase tracking-tighter leading-none mb-2">
              ENTRY <span className="text-primary">PASS</span>
            </h1>
            <p className="text-slate-500 font-bold uppercase tracking-[0.4em] text-[12px]">
              Secure Ticket ID: {ticketId || 'TCK-000-000'}
            </p>
          </div>
          <div className="bg-primary text-black px-6 py-2 rounded-full font-black uppercase text-xs italic">
            {event?.category || 'General'}
          </div>
        </div>

        {/* Main Content */}
        <div className="space-y-10">
          <div>
            <span className="text-slate-600 text-[10px] font-black uppercase tracking-widest block mb-2">Event Title</span>
            <h2 className="text-4xl font-black uppercase italic leading-tight text-white">
              {event?.title || 'Event Name'}
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-10">
            <div>
              <span className="text-slate-600 text-[10px] font-black uppercase tracking-widest block mb-2">Date</span>
              <p className="text-xl font-bold uppercase tracking-tight">
                {event?.date ? new Date(event.date).toDateString() : 'TBA'}
              </p>
            </div>
            <div>
              <span className="text-slate-600 text-[10px] font-black uppercase tracking-widest block mb-2">Venue</span>
              <p className="text-xl font-bold uppercase tracking-tight">
                {event?.location || 'Main Arena'}
              </p>
            </div>
          </div>
        </div>

        {/* Footer Area */}
        <div className="mt-12 pt-10 border-t-2 border-dashed border-white/10 flex justify-between items-center">
          <div>
            <span className="text-slate-600 text-[10px] font-black uppercase tracking-widest block mb-2">Authorized Holder</span>
            <p className="text-2xl font-black text-primary uppercase italic">
              {user?.name || 'Authorized Guest'}
            </p>
          </div>
          
          {/* Real-time QR Code Generation */}
          <div className="bg-white p-3 rounded-2xl shadow-[0_0_20px_rgba(255,255,255,0.1)]">
            <img 
              src={`https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=TICKET-${ticketId}`} 
              alt="Security QR"
              className="w-24 h-24"
            />
          </div>
        </div>
      </div>
    </div>
  );
});

export default TicketTemplate;