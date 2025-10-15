import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { bookSeats, getEventById } from "../services/api";

const BookingForm = () => {
  const { state } = useLocation();
  const selectedEvent = state?.event;
  const [event, setEvent] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [userId, setUserId] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Fetch event data
  useEffect(() => {
    const fetchEvent = async () => {
      if (!selectedEvent?._id) return;
      try {
        const res = await getEventById(selectedEvent._id);
        setEvent(res.data);
      } catch (err) {
        console.error("Error loading event:", err);
      }
    };
    fetchEvent();
  }, [selectedEvent]);

  const handleSeatSelect = (num) => {
    if (event.bookedSeatNumbers.includes(num)) return; // cannot select booked
    setSelectedSeats((prev) =>
      prev.includes(num)
        ? prev.filter((s) => s !== num)
        : [...prev, num]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!userId || selectedSeats.length === 0) {
      alert("Please enter your ID and select at least one seat.");
      return;
    }

    setLoading(true);
    try {
      await bookSeats({
        eventId: event._id,
        userId,
        seats: selectedSeats,
      });
      alert("Booking successful!");
      navigate("/confirmation", {
        state: { event, selectedSeats, userId },
      });
    } catch (err) {
      console.error("Booking error:", err);
      alert("Booking failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!event)
    return <p className="text-center text-gray-300">Loading event...</p>;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white px-4">
      <div className="bg-gray-800 p-6 rounded-2xl shadow-lg w-full max-w-lg">
        <h2 className="text-2xl font-bold text-center mb-6">
          Book Seats for {event.name}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Enter your name or ID"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            className="w-full p-2 rounded-md bg-gray-700 text-white border border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />

          <div>
            <p className="mb-2 font-semibold">Select Your Seats:</p>
            <div className="grid grid-cols-8 gap-2">
              {Array.from({ length: event.totalSeats }, (_, i) => i + 1).map((num) => {
                const isBooked = event.bookedSeatNumbers.includes(num);
                const isSelected = selectedSeats.includes(num);
                return (
                  <button
                    type="button"
                    key={num}
                    onClick={() => handleSeatSelect(num)}
                    disabled={isBooked}
                    className={`p-2 rounded-md text-sm font-semibold transition-colors ${
                      isBooked
                        ? "bg-red-600 cursor-not-allowed opacity-70"
                        : isSelected
                        ? "bg-green-500"
                        : "bg-gray-600 hover:bg-gray-500"
                    }`}
                  >
                    {num}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 rounded-md bg-gradient-to-r from-indigo-600 to-purple-600 hover:opacity-90 disabled:opacity-50"
          >
            {loading ? "Booking..." : "Confirm Booking"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookingForm;
