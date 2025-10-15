import mongoose from "mongoose";
import dotenv from "dotenv";
import Event from "./models/Event.js";

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/eventDB";

const seedEvents = async () => {
  await mongoose.connect(MONGO_URI);
  await Event.deleteMany({});

  const makeSeats = (count) =>
    Array.from({ length: count }, (_, i) => ({
      number: (i + 1).toString(),
      isBooked: false,
    }));

  const events = [
    {
      name: "Music Concert",
      date: new Date(),
      totalSeats: 50,
      bookedSeats: 10,
      location: "Mumbai",
      description: "A live concert with top artists.",
      seats: makeSeats(50),
    },
    {
      name: "Tech Conference",
      date: new Date(),
      totalSeats: 100,
      bookedSeats: 5,
      location: "Pune",
      description: "Annual technology conference for developers.",
      seats: makeSeats(100),
    },
    {
      name: "Comedy Show",
      date: new Date(),
      totalSeats: 80,
      bookedSeats: 2,
      location: "Delhi",
      description: "Stand-up comedy night.",
      seats: makeSeats(80),
    },
  ];

  await Event.insertMany(events);
  console.log("✅ Events seeded successfully!");
  mongoose.disconnect();
};

seedEvents();
