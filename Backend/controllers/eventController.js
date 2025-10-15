import Event from "../models/Event.js";

// 🟢 Get all events
export const getEvents = async (req, res) => {
  try {
    const events = await Event.find();
    res.json(events);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 🟢 Get single event by ID
export const getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found" });
    res.json(event);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 🟢 Create new event
export const createEvent = async (req, res) => {
  try {
    const { name, date, totalSeats, location, description } = req.body;

    // Generate seat numbers automatically
    const seats = Array.from({ length: totalSeats }, (_, i) => ({
      number: `${i + 1}`,
      isBooked: false,
    }));

    const newEvent = new Event({
      name,
      date,
      totalSeats,
      bookedSeats: 0,
      location,
      description,
      seats,
    });

    const savedEvent = await newEvent.save();
    res.status(201).json(savedEvent);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// 🟢 Delete event
export const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found" });
    res.json({ message: "Event deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
