export const bookSeats = async (req, res) => {
  try {
    const { userId, eventId, selectedSeats } = req.body;

    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ message: "Event not found" });

    // check if seats are available
    const unavailable = selectedSeats.some((s) => {
      const seat = event.seats.find((seat) => seat.number === s);
      return !seat || seat.isBooked;
    });

    if (unavailable) {
      return res.status(400).json({ message: "One or more seats already booked" });
    }

    // mark seats as booked
    event.seats = event.seats.map((seat) =>
      selectedSeats.includes(seat.number)
        ? { ...seat.toObject(), isBooked: true }
        : seat
    );

    event.bookedSeats += selectedSeats.length;
    await event.save();

    const booking = await Booking.create({
      userId,
      eventId,
      seatsBooked: selectedSeats.length,
    });

    res.status(201).json({ message: "Booking successful", booking });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
