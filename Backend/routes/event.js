import express from "express";
import Event from "../models/Event.js";

const router = express.Router();

// Get all events
router.get("/", async (req, res) => {
  const events = await Event.find();
  res.json(events);
});

// Get event by ID
router.get("/:id", async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (!event) return res.status(404).json({ message: "Event not found" });
  res.json(event);
});

// Add new event
router.post("/", async (req, res) => {
  try {
    const { name, location, date, totalSeats, description } = req.body;

    // auto-create seats
    const seats = Array.from({ length: totalSeats }, (_, i) => ({
      number: `S${i + 1}`,
      isBooked: false,
    }));

    const newEvent = new Event({
      name,
      location,
      date,
      totalSeats,
      description,
      seats,
    });

    await newEvent.save();
    res.status(201).json(newEvent);
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: err.message });
  }
});


// Delete event
router.delete("/:id", async (req, res) => {
  try {
    await Event.findByIdAndDelete(req.params.id);
    res.json({ message: "Event deleted" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete event" });
  }
});


// Book selected seats for an event
router.post("/:id/book", async (req, res) => {
  const { seatNumbers, userId } = req.body;

  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found" });

    seatNumbers.forEach((num) => {
      const seat = event.seats.find((s) => s.number === num);
      if (seat && !seat.isBooked) seat.isBooked = true;
    });

    event.bookedSeats = event.seats.filter((s) => s.isBooked).length;
    await event.save();

    res.json({ message: "Seats booked successfully!", event });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


export default router;
