import mongoose from "mongoose";

const seatSchema = new mongoose.Schema({
  number: { type: String, required: true },
  isBooked: { type: Boolean, default: false },
});

const eventSchema = new mongoose.Schema({
  name: { type: String, required: true },
  location: { type: String, required: true },
  date: { type: Date, required: true },
  totalSeats: { type: Number, required: true },
  bookedSeats: { type: Number, default: 0 },
  description: { type: String },
  seats: [seatSchema], // 👈 Seats array
});

export default mongoose.model("Event", eventSchema);
