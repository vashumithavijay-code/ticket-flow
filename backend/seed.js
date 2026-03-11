const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Event = require('./models/Event');

dotenv.config();

const dummyEvents = [
  {
    title: "NEON NIGHTS 2026",
    description: "A cyberpunk music experience with immersive 3D visuals.",
    date: new Date("2026-05-15"),
    location: "Neo-Tokyo Arena",
    price: 120,
    seats: {} // All seats start as available
  },
  {
    title: "TECH SUMMIT: ALPHA",
    description: "The premier gathering for distributed systems engineers.",
    date: new Date("2026-06-20"),
    location: "Silicon Valley Hub",
    price: 250,
    seats: {}
  },
  {
    title: "QUANTUM OPERA",
    description: "Classic vocals meet quantum-generated acoustics.",
    date: new Date("2026-07-10"),
    location: "Global Opera House",
    price: 85,
    seats: {}
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Event.deleteMany({}); // Clears old data so you don't have duplicates
    await Event.insertMany(dummyEvents);
    console.log("🔥 DATABASE SEEDED! 5 Events Added.");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedDB();