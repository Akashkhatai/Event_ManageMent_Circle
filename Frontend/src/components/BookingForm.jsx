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
      prev.includes(seatNum)
        ? prev.filter((s) => s !== seatNum)
        : [...prev, seatNum]
    );
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!userId || selectedSeats.length === 0) {
      alert("Please enter User ID and select at least one seat");
      return;
    }
    await axios.post(`http://localhost:5000/api/events/${event._id}/book`, {
      seatNumbers: selectedSeats,
      userId,
    });
    alert("Booking successful!");
    navigate("/");
  };

  if (!event) return <p className="text-center mt-10 text-gray-500">Loading event...</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-blue-200 flex items-center justify-center py-10 px-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-2xl">
        <h2 className="text-3xl font-bold text-center mb-6 text-indigo-700">
          🎟 Book Seats for {event.name}
        </h2>

        <form onSubmit={handleBooking} className="space-y-5">
          <div>
            <label className="block text-gray-700 font-medium mb-1">User ID</label>
            <input
              type="text"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-indigo-400"
              placeholder="Enter your User ID"
            />
          </div>

          <div>
            <h3 className="font-semibold mb-2 text-gray-700">Select Your Seats:</h3>
            <div className="grid grid-cols-8 gap-2 justify-items-center">
              {event.seats.map((seat) => (
                <button
                  type="button"
                  key={seat.number}
                  onClick={() => toggleSeat(seat.number)}
                  disabled={seat.isBooked}
                  className={`w-8 h-8 text-sm font-semibold rounded-lg transition transform hover:scale-110 ${
                    seat.isBooked
                      ? "bg-gray-400 cursor-not-allowed text-white"
                      : selectedSeats.includes(seat.number)
                      ? "bg-green-500 text-white"
                      : "bg-blue-100 hover:bg-blue-300 text-gray-800"
                  }`}
                >
                  {seat.number.replace("S", "")}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-indigo-500 to-blue-600 text-white py-2 rounded-lg font-medium hover:opacity-90 transition"
          >
            Confirm Booking
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookingForm;
