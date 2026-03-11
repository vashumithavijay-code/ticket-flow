import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation, Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { LogOut, LayoutDashboard, Calendar, PlusCircle, Ticket as TicketIcon, Bell } from 'lucide-react';

// Page Imports
import Home from './pages/Home';
import Login from './pages/Login';
import Events from './pages/Events';
import SeatSelection from './pages/SeatSelection';
import AdminDashboard from './pages/AdminDashboard';
import CreateEvent from './pages/CreateEvent';
import MyTickets from './pages/MyTickets'; // New Customer Page
import Success from './pages/Success';

// 1. Navbar Component (Role-Aware)
const Navbar = () => {
  const profile = JSON.parse(localStorage.getItem('profile'));
  if (!profile) return null;

  const handleLogout = () => {
    localStorage.removeItem('profile');
    window.location.href = '/login';
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#020617]/80 backdrop-blur-xl border-b border-white/10 px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to={profile.role === 'admin' ? "/admin-dashboard" : "/events"} className="text-xl font-black italic tracking-tighter text-white">
          TICKET<span className="text-primary">FLOW</span>
        </Link>
        
        <div className="flex items-center gap-4 md:gap-8">
          {/* Customer Specific Links */}
          {profile.role === 'user' && (
            <>
              <Link to="/events" className="nav-link"><Calendar size={18} /> <span>Events</span></Link>
              <Link to="/tickets" className="nav-link"><TicketIcon size={18} /> <span>My Passes</span></Link>
            </>
          )}

          {/* Admin Specific Links */}
          {profile.role === 'admin' && (
            <>
              <Link to="/admin-dashboard" className="nav-link"><LayoutDashboard size={18} /> <span>Dashboard</span></Link>
              <Link to="/create-event" className="nav-link"><PlusCircle size={18} /> <span>Create</span></Link>
            </>
          )}

          <div className="h-6 w-[1px] bg-white/10 hidden md:block" />

          <div className="flex items-center gap-3">
            <div className="hidden sm:block text-right">
              <p className="text-xs font-bold text-white leading-none">{profile.name}</p>
              <p className="text-[10px] text-primary uppercase tracking-widest font-black">{profile.role}</p>
            </div>
            <button onClick={handleLogout} className="p-2 rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all">
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

// 2. Protected Route Wrapper (Role-Enforced)
const ProtectedRoute = ({ children, adminOnly = false, userOnly = false }) => {
  const profile = JSON.parse(localStorage.getItem('profile'));
  
  if (!profile) return <Navigate to="/login" />;
  
  // Prevent users from accessing admin pages
  if (adminOnly && profile.role !== 'admin') return <Navigate to="/events" />;
  
  // Prevent admins from accessing user booking pages
  if (userOnly && profile.role !== 'user') return <Navigate to="/admin-dashboard" />;
  
  return children;
};

// 3. Animation Wrapper
const PageTransition = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    className="pt-28 pb-12 min-h-screen"
  >
    {children}
  </motion.div>
);

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        {/* Public */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />

        {/* Customer Only (Browsing, Booking, Tickets) */}
        <Route path="/events" element={
          <ProtectedRoute userOnly={true}>
            <PageTransition><Events /></PageTransition>
          </ProtectedRoute>
        } />
        <Route path="/book/:eventId" element={
          <ProtectedRoute userOnly={true}>
            <PageTransition><SeatSelection /></PageTransition>
          </ProtectedRoute>
        } />
        <Route path="/success" element={
          <ProtectedRoute userOnly={true}>
            <PageTransition><Success /></PageTransition>
          </ProtectedRoute>
        } />
        <Route path="/tickets" element={
          <ProtectedRoute userOnly={true}>
            <PageTransition><MyTickets /></PageTransition>
          </ProtectedRoute>
        } />

        {/* Admin Only (Creation, Revenue, Refunds) */}
        <Route path="/admin-dashboard" element={
          <ProtectedRoute adminOnly={true}>
            <PageTransition><AdminDashboard /></PageTransition>
          </ProtectedRoute>
        } />
        <Route path="/create-event" element={
          <ProtectedRoute adminOnly={true}>
            <PageTransition><CreateEvent /></PageTransition>
          </ProtectedRoute>
        } />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#020617] text-slate-200">
        <div className="fixed inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />
        <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 blur-[120px] rounded-full" />
        <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full" />
        
        <Navbar />
        <AnimatedRoutes />
      </div>
    </Router>
  );
}

export default App;