// GET Sales Report
exports.getSalesReport = async (req, res) => {
    try {
        const events = await Event.find();
        let totalRevenue = 0;
        let totalTickets = 0;

        events.forEach(event => {
            event.seats.forEach(seat => {
                if (seat.status === 'booked') {
                    totalRevenue += seat.pricePaid;
                    totalTickets++;
                }
            });
        });
        res.json({ totalRevenue, totalTickets, events });
    } catch (err) {
        res.status(500).json({ message: "Error generating report" });
    }
};

// REFUND (Delete Booking)
exports.processRefund = async (req, res) => {
    try {
        const { eventId, seatId } = req.body;
        const event = await Event.findById(eventId);
        
        // Reset the seat back to available
        if (event.seats.has(seatId)) {
            event.seats.delete(seatId); 
            await event.save();
            return res.json({ message: "Refund processed. Seat is now available." });
        }
        res.status(404).json({ message: "Seat not found" });
    } catch (err) {
        res.status(500).json({ message: "Refund failed" });
    }
};