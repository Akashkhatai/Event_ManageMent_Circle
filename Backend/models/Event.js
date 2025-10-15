import mongoose from "mongoose";

const eventSchema = new mongoose.Schema({
  name: { type: String, required: true },
  location: { type: String, required: true },
  totalSeats: { type: Number, required: true },
  bookedSeats: { type: Number, default: 0 },
  bookedSeatNumbers: { type: [Number], default: [] }, //  store reserved seats
  date: { type: Date, required: true },
  description: { type: String },
});

export default mongoose.model("Event", eventSchema);
