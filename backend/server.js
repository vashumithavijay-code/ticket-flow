const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

// 1. Initialize environment variables and Database
dotenv.config();
connectDB();

const app = express();
const server = http.createServer(app);

// 2. Middleware
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.use(express.json());

// 3. Real-Time Socket.io Engine
const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173",
        methods: ["GET", "POST"]
    }
});

// Temporary memory for seat locks (In a production app, use Redis here)
const activeLocks = {}; 

io.on('connection', (socket) => {
    console.log(`📡 New User Connected: ${socket.id}`);

    // Join a specific event room
    socket.on('join-event', (eventId) => {
        socket.join(eventId);
        // Send existing locks for this event to the newcomer
        socket.emit('seat-status-updated', activeLocks[eventId] || {});
    });

    // Handle Seat Locking/Unlocking
    socket.on('toggle-lock', ({ eventId, seatId, userId }) => {
        if (!activeLocks[eventId]) activeLocks[eventId] = {};

        if (activeLocks[eventId][seatId]) {
            // If already locked by this user, unlock it
            if (activeLocks[eventId][seatId] === userId) {
                delete activeLocks[eventId][seatId];
            }
        } else {
            // Lock the seat for this user
            activeLocks[eventId][seatId] = userId;
        }

        // Broadcast updated seat map to everyone in the event room
        io.to(eventId).emit('seat-status-updated', activeLocks[eventId]);
    });

    socket.on('disconnect', () => {
        console.log('🔌 User disconnected');
    });
});

// 4. API Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/events', require('./routes/eventRoutes'));

// 5. Start Server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
    console.log(`✅ SERVER RUNNING ON PORT: ${PORT}`);
    console.log(`🚀 Real-time engine is live`);
});