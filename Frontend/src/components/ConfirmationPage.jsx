import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const ConfirmationPage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const booking = state?.booking;

  if (!booking) {
    return (
      <div className="text-center mt-10">
        <h2 className="text-xl font-semibold text-gray-700">
          No booking data found.
        </h2>
        <button
        
          onClick={() => navigate("/")}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Go Back
        </button>
      </div>
    );

  }

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-green-50 rounded-2xl shadow-lg border border-green-200">
      <h2 className="text-2xl font-bold text-green-700 mb-4 text-center">
         Booking Confirmed!

      </h2>

      <div className="space-y-3 text-gray-800">
        <p>
          <span className="font-semibold">Booking ID:</span>{" "}
          {booking._id}
        </p>
        <p>
          <span className="font-semibold">Event ID:</span>{" "}
          {booking.eventId}
        </p>
        <p>
          <span className="font-semibold">User ID:</span>{" "}
          {booking.userId}
        </p>
        <p>
          <span className="font-semibold">Seats Booked:</span>{" "}
          {booking.seatsBooked}
        </p>

        <p>
          <span className="font-semibold">Booking Time:</span>{" "}
          {new Date(booking.bookingTime).toLocaleString()}
        </p>
      </div>

      <div className="mt-6 text-center">
        <button
          onClick={() => navigate("/")}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Back to Events
        </button>

      </div>
    </div>
  );
};

export default ConfirmationPage;
