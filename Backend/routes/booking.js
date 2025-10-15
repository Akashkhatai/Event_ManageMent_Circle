import express from "express";
import Event from "../models/Event.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { eventId, userId, seats } = req.body;

    if (!eventId || !userId || !seats || seats.length === 0) {
      return res.status(400).json({ message: "Missing booking details" });
    }

    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ message: "Event not found" });

    // Check if any selected seats are already booked
    const alreadyBooked = seats.some((s) =>
      event.bookedSeatNumbers.includes(s)
    );
    if (alreadyBooked)
      return res.status(400).json({ message: "Some seats are already booked" });

    // Add seats to the booked list
    event.bookedSeats += seats.length;
    event.bookedSeatNumbers.push(...seats);
    await event.save();

    return res.status(200).json({
      message: "Booking successful",
      event,
      bookedSeats: event.bookedSeatNumbers,
    });
  } catch (err) {
    console.error("Booking error:", err);
    res.status(500).json({ message: "Server error during booking" });
  }
});

export default router;
