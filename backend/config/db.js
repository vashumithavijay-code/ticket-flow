const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Connects using your new Atlas string from the .env file
    const conn = await mongoose.connect(process.env.MONGO_URI);
    
    console.log(`🚀 DATABASE CONNECTED: ${conn.connection.host}`);
    console.log(`📂 Project: TicketFlow_Live`);
  } catch (error) {
    console.error(`❌ Connection Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;