import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getEvents, deleteEvent } from "../services/api";

const EventList = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Load all events
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await getEvents();
        setEvents(res.data);
      } catch (err) {
        console.error("Failed to fetch events:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  // Delete event
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this event?")) return;

    try {
      await deleteEvent(id);
      setEvents(events.filter((e) => e._id !== id));
    } catch (err) {
      console.error("Error deleting event:", err);
      alert("Failed to delete event.");
    }
  };

  if (loading) return <p className="text-center mt-10">Loading events...</p>;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">🎉 Upcoming Events</h1>
        <button
          onClick={() => navigate("/add")}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
        >
          ➕ Add Event
        </button>
      </div>

      {events.length === 0 ? (
        <p className="text-gray-500 text-center">
          No events available. Try adding one!
        </p>
      ) : (
        <ul className="space-y-4">
          {events.map((event) => (
            <li
              key={event._id}
              className="p-4 border rounded-lg hover:bg-gray-50 transition flex justify-between items-center"
            >
              <div
                onClick={() => navigate("/book", { state: { event } })}
                className="cursor-pointer flex-1"
              >
                <h2 className="font-semibold text-lg">{event.name}</h2>
                <p className="text-gray-600">{event.location}</p>
                <p className="text-sm text-gray-500">
                  Seats: {event.bookedSeats}/{event.totalSeats}
                </p>
              </div>

              <button
                onClick={() => handleDelete(event._id)}
                className="ml-4 bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              >
                🗑 Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default EventList;
