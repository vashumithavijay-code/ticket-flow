const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema({
  title: { 
    type: String, 
    required: true 
  },
  description: { 
    type: String 
  },
  date: { 
    type: Date, 
    required: true 
  },
  location: { 
    type: String, 
    required: true 
  },
  // Multi-tier pricing configuration
  priceTiers: {
    vip: { type: Number, default: 200 },
    gold: { type: Number, default: 150 },
    silver: { type: Number, default: 100 }
  },
  // Rule to prevent scalping
  maxTicketsPerUser: { 
    type: Number, 
    default: 4 
  },
  // The Seat Map: Key is SeatID (e.g., "S1"), Value is the seat object
  seats: {
    type: Map,
    of: new mongoose.Schema({
      status: { 
        type: String, 
        enum: ['available', 'locked', 'booked'], 
        default: 'available' 
      },
      tier: { 
        type: String, 
        enum: ['vip', 'gold', 'silver'], 
        required: true 
      },
      userEmail: { 
        type: String 
      },
      pricePaid: { 
        type: Number 
      },
      bookedAt: { 
        type: Date, 
        default: Date.now 
      }
    }, { _id: false }), // We don't need separate IDs for every seat object
    default: {}
  }
}, { timestamps: true });

module.exports = mongoose.model('Event', EventSchema);