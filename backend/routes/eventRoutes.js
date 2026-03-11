const express = require('express');
const router = express.Router();
const Event = require('../models/Event');

// 1. GET ALL EVENTS
router.get('/', async (req, res) => {
  try {
    const events = await Event.find().sort({ createdAt: -1 });
    res.json(events);
  } catch (err) {
    res.status(500).json({ message: "Error fetching events" });
  }
});

// 2. CREATE NEW TIERED EVENT
router.post('/', async (req, res) => {
  try {
    const { title, description, date, location, priceTiers, maxTicketsPerUser } = req.body;
    
    const newEvent = new Event({
      title,
      description,
      date,
      location,
      priceTiers, // Stores VIP, Gold, Silver prices
      maxTicketsPerUser: maxTicketsPerUser || 4,
      seats: {} // Map to store seat objects { status, tier, userEmail, pricePaid }
    });

    const savedEvent = await newEvent.save();
    res.status(201).json(savedEvent);
  } catch (err) {
    res.status(400).json({ message: "Error creating event. Check tiered data structure." });
  }
});

// 3. BOOK SEATS (With Scalping Protection)
router.post('/book', async (req, res) => {
  try {
    const { eventId, selectedSeats, userEmail } = req.body;
    const event = await Event.findById(eventId);

    if (!event) return res.status(404).json({ message: "Event not found" });

    // Anti-Scalping Check: Count seats already booked by this email
    const existingBookings = Array.from(event.seats.values()).filter(s => s.userEmail === userEmail).length;
    if (existingBookings + selectedSeats.length > event.maxTicketsPerUser) {
      return res.status(400).json({ message: `Limit exceeded. Max ${event.maxTicketsPerUser} tickets allowed.` });
    }

    // Process each seat
    selectedSeats.forEach(seat => {
      const { seatId, tier } = seat;
      event.seats.set(seatId, {
        status: 'booked',
        tier: tier,
        userEmail: userEmail,
        pricePaid: event.priceTiers[tier]
      });
    });

    await event.save();
    res.json({ message: "Booking confirmed!", eventTitle: event.title });
  } catch (err) {
    res.status(500).json({ message: "Booking failed on server." });
  }
});

// 4. REFUND / RELEASE SEAT (Admin Only)
router.post('/refund', async (req, res) => {
  try {
    const { eventId, seatId } = req.body;
    const event = await Event.findById(eventId);

    if (event.seats.has(seatId)) {
      event.seats.delete(seatId); // Removes the seat from the Map, making it available again
      await event.save();
      return res.json({ message: "Refund processed and seat released." });
    }
    res.status(404).json({ message: "Seat record not found." });
  } catch (err) {
    res.status(500).json({ message: "Error processing refund." });
  }
});

// 5. DELETE EVENT
router.delete('/:id', async (req, res) => {
  try {
    await Event.findByIdAndDelete(req.params.id);
    res.json({ message: "Event deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting event" });
  }
});

// 6. GET SINGLE EVENT
router.get('/:id', async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    res.json(event);
  } catch (err) {
    res.status(404).json({ message: "Event not found" });
  }
});

module.exports = router;