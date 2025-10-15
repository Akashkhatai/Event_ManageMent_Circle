import React, { useState } from "react";
import { addEvent } from "../services/api";
import { useNavigate } from "react-router-dom";

const AddEvent = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    location: "",
    totalSeats: "",
    date: "",
    description: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addEvent(form);
      alert("✅ Event added successfully!");
      navigate("/");
    } catch (err) {
      console.error(err);
      alert("❌ Failed to add event. Try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-gray-200 px-4">
      <div className="w-full max-w-md bg-gray-900 border border-gray-800 rounded-2xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-center text-teal-400 mb-6">
          ➕ Add New Event
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Event Name */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Event Name
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Music Concert"
              required
              className="w-full p-2 border border-gray-700 rounded-md bg-gray-800 text-gray-100 placeholder-gray-500 focus:ring-2 focus:ring-teal-500 focus:outline-none"
            />
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Location
            </label>
            <input
              type="text"
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder="e.g. Delhi, India"
              required
              className="w-full p-2 border border-gray-700 rounded-md bg-gray-800 text-gray-100 placeholder-gray-500 focus:ring-2 focus:ring-teal-500 focus:outline-none"
            />
          </div>

          {/* Total Seats */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Total Seats
            </label>
            <input
              type="number"
              name="totalSeats"
              value={form.totalSeats}
              onChange={handleChange}
              placeholder="e.g. 100"
              required
              className="w-full p-2 border border-gray-700 rounded-md bg-gray-800 text-gray-100 placeholder-gray-500 focus:ring-2 focus:ring-teal-500 focus:outline-none"
            />
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Date
            </label>
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              required
              className="w-full p-2 border border-gray-700 rounded-md bg-gray-800 text-gray-100 focus:ring-2 focus:ring-teal-500 focus:outline-none"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Description (optional)
            </label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Brief details about the event..."
              className="w-full p-2 border border-gray-700 rounded-md bg-gray-800 text-gray-100 placeholder-gray-500 focus:ring-2 focus:ring-teal-500 focus:outline-none resize-none"
              rows={3}
            ></textarea>
          </div>

          {/* Buttons */}
          <div className="flex justify-between items-center pt-2">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="px-4 py-2 bg-gray-800 text-gray-300 rounded-md hover:bg-gray-700 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-700 transition"
            >
              Save Event
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddEvent;
