import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { bookSeats } from "../services/api";
import axios from "axios";

const BookingForm = () => {
  const { state } = useLocation();
  const selectedEvent = state?.event;
  const [event, setEvent] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [userId, setUserId] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();



  useEffect(() => {
    const fetchEvent = async () => {
      if (!selectedEvent) return;
      const res = await axios.get(
        `http://localhost:5000/api/events/${selectedEvent._id}`
      );
      setEvent(res.data);
    };
    fetchEvent();
  }, [selectedEvent]);

  const handleSeatSelect = (seat) => {
    setSelectedSeats((prev) =>
      prev.includes(seat)
        ? prev.filter((s) => s !== seat)
        : [...prev, seat]
    );
  };





  const handleBooking = async (e) => {
    e.preventDefault();
    if (!userId || selectedSeats.length === 0)
      return alert("Please enter a User ID and select at least one seat.");

    setLoading(true);
    try {
      const res = await bookSeats({
        userId,
        eventId: event._id,
        seatsBooked: selectedSeats.length,
      });
      navigate("/confirmation", { state: { booking: res.data.booking } });
    } catch (err) {
      alert("Booking failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!event) return <p className="text-center mt-10">Loading event...</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-blue-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4 transition-colors duration-500">
      <div className="bg-white/90 dark:bg-gray-800/80 backdrop-blur-lg shadow-2xl rounded-2xl p-8 max-w-md w-full border border-gray-200 dark:border-gray-700 transition-all duration-500">
        <h2 className="text-2xl font-bold text-center mb-6 text-indigo-700 dark:text-indigo-400">
          Book Seats for {event.name}
        </h2>

        <form onSubmit={handleBooking} className="space-y-5">
          {/* User ID Input */}



          <div>
            <label className="block text-gray-700 dark:text-gray-200 font-medium mb-1">
              User ID
            </label>
            <input
              type="text"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              placeholder="Enter your name or ID"
              className="w-full p-2 border rounded-md bg-gray-50 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>

          {/* Seat Selection */}

          <div>
            <label className="block text-gray-700 dark:text-gray-200 font-medium mb-2">
              Select Your Seats:
            </label>
            <div className="grid grid-cols-8 gap-2">
              {Array.from({ length: event.totalSeats }, (_, i) => i + 1).map(
                (seat) => (
                  <button
                    type="button"
                    key={seat}
                    onClick={() => handleSeatSelect(seat)}
                    className={`p-2 text-sm rounded-md border font-medium transition
                      ${
                        selectedSeats.includes(seat)
                          ? "bg-green-500 text-white border-green-600"
                          : "bg-gray-200 dark:bg-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600"
                      }`}
                  >
                    {seat}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 mt-4 rounded-md text-white font-semibold
            bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700
            disabled:opacity-50 transition duration-300"
          >
            {loading ? "Booking..." : "Confirm Booking"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookingForm;
