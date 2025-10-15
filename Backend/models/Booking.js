import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  eventId: { type: mongoose.Schema.Types.ObjectId, ref: "Event", required: true },
  seatsBooked: { type: Number, required: true },
  bookingTime: { type: Date, default: Date.now },
});

export default mongoose.model("Booking", bookingSchema);
