import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

const BookingForm = () => {
  const { state } = useLocation();
  const selectedEvent = state?.event;
  const [event, setEvent] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [userId, setUserId] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEvent = async () => {
      if (!selectedEvent) return;
      const res = await axios.get(`http://localhost:5000/api/events/${selectedEvent._id}`);
      setEvent(res.data);
    };
    fetchEvent();
  }, [selectedEvent]);

  const toggleSeat = (seatNum) => {
    setSelectedSeats((prev) =>
      prev.includes(seatNum) ? prev.filter((s) => s !== seatNum) : [...prev, seatNum]
    );
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!userId || selectedSeats.length === 0) {
      alert("Please enter user ID and select seats");
      return;
    }

    await axios.post(`http://localhost:5000/api/events/${event._id}/book`, {
      seatNumbers: selectedSeats,
      userId,
    });

    alert("Booking successful!");
    navigate("/");
  };

  if (!event) return <p className="text-center mt-10">Loading event...</p>;

  return (
    <div className="max-w-lg mx-auto mt-10 p-6 bg-white shadow-xl rounded-2xl">
      <h2 className="text-2xl font-bold mb-4 text-center text-gray-800">
        🎟 Book Seats for {event.name}
      </h2>

      <form onSubmit={handleBooking}>
        <div className="mb-4">
          <label className="block text-gray-700 font-semibold mb-1">
            Enter User ID
          </label>
          <input
            type="text"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            required
            className="w-full border p-2 rounded"
          />
        </div>

        <h3 className="font-semibold text-gray-700 mb-2">Select Your Seats:</h3>
        <div className="grid grid-cols-8 gap-2 mb-4">
          {event.seats.map((seat) => (
            <button
              type="button"
              key={seat.number}
              onClick={() => toggleSeat(seat.number)}
              disabled={seat.isBooked}
              className={`p-2 rounded text-sm font-medium ${
                seat.isBooked
                  ? "bg-gray-400 cursor-not-allowed"
                  : selectedSeats.includes(seat.number)
                  ? "bg-green-500 text-white"
                  : "bg-blue-100 hover:bg-blue-300"
              }`}
            >
              {seat.number}
            </button>
          ))}
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Confirm Booking
        </button>
      </form>
    </div>
  );
};

export default BookingForm;
