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
      <div className="flex justify-center items-center h-screen text-lg font-semibold text-gray-400">
        Loading events...
      </div>
    );

  return (
    <div className="min-h-screen bg-black text-gray-200 py-10 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-10">
          <h1 className="text-3xl font-extrabold flex items-center gap-2 text-white">
            Upcoming <span className="text-teal-400">Events</span>
          </h1>

          <button
            onClick={() => navigate("/add")}
            className="px-5 py-2.5 rounded-lg shadow-md bg-teal-600 hover:bg-teal-700 text-white font-medium transition-all"
          >
            Add Event
          </button>
        </div>

        {/* Event Cards */}


        {events.length === 0 ? (
          <p className="text-center text-lg text-gray-500">
            No events available. Try adding one!
          </p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event) => (
              <div
                key={event._id}
                className="group p-6 rounded-2xl bg-gray-900 border border-gray-800 shadow-md hover:shadow-xl transition-all duration-300 relative overflow-hidden"
              >
                {/* Header: Name + Delete */}
                
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h2 className="text-xl font-semibold text-gray-100 group-hover:text-teal-400 transition">
                      {event.name}
                    </h2>
                    <p className="text-sm text-gray-500">
                      {new Date(event.date).toLocaleDateString()}
                    </p>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(event._id);
                    }}
                    className="text-xs px-3 py-1.5 rounded-md bg-gray-800 text-red-400 hover:bg-red-500 hover:text-white font-medium transition"
                    title="Delete Event"
                  >
                    Delete
                  </button>
                </div>

                {/* Event Info */}
                <div
                  onClick={() => navigate("/book", { state: { event } })}
                  className="cursor-pointer space-y-2"
                >
                  <p className="text-gray-300">
                    -> <span className="font-medium">{event.location}</span>
                  </p>

                  <p className="text-sm text-gray-400">
                    Seats:{" "}
                    <span className="text-teal-400 font-medium">
                      {event.bookedSeats}
                    </span>{" "}
                    / {event.totalSeats}
                  </p>

                  <p className="text-sm leading-relaxed text-gray-400">
                    {event.description || "No description available."}
                  </p>
                </div>

                {/* Hover Glow Border */}
                <div className="absolute inset-0 border-2 border-transparent rounded-2xl group-hover:border-teal-500 transition-all duration-300 pointer-events-none"></div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default EventList;
