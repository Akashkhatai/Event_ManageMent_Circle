import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getEvents, deleteEvent } from "../services/api";

const EventList = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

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

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this event?")) return;
    try {
      await deleteEvent(id);
      setEvents(events.filter((e) => e._id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete event");
    }
  };

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen text-lg font-semibold text-gray-600">
        Loading events...
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-10 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
            🎉 Upcoming Events
          </h1>
          <button
            onClick={() => navigate("/add")}
            className="bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-2 rounded-lg shadow-md hover:shadow-lg transition transform hover:-translate-y-1"
          >
            ➕ Add Event
          </button>
        </div>

        {events.length === 0 ? (
          <p className="text-gray-500 text-center text-lg">
            No events available. Try adding one!
          </p>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {events.map((event) => (
              <div
                key={event._id}
                className="bg-white p-5 rounded-xl shadow-md hover:shadow-lg transition transform hover:-translate-y-1 cursor-pointer relative"
              >
                <div
                  onClick={() => navigate("/book", { state: { event } })}
                  className="space-y-2"
                >
                  <h2 className="text-xl font-semibold text-gray-800">
                    {event.name}
                  </h2>
                  <p className="text-gray-600">{event.location}</p>
                  <p className="text-gray-500 text-sm">
                    Seats: {event.bookedSeats}/{event.totalSeats}
                  </p>
                </div>
                <button
                  onClick={() => handleDelete(event._id)}
                  className="absolute top-3 right-3 text-red-500 hover:text-red-700"
                >
                  🗑
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default EventList;
