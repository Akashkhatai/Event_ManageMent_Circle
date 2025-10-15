import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getEvents, deleteEvent } from "../services/api";

const EventList = ({ darkMode }) => {   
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
      <div
        className={`flex justify-center items-center h-screen text-lg font-semibold ${
          darkMode ? "text-gray-300" : "text-gray-600"
        }`}
      >
        Loading events...
      </div>
    );

  return (
    <div
      className={`min-h-screen transition-colors duration-500 py-10 px-6 ${
        darkMode
          ? "bg-gradient-to-br from-gray-900 to-gray-800 text-gray-100"
          : "bg-gradient-to-br from-gray-50 to-amber-50 text-gray-900"
      }`}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-10">
          <h1 className="text-3xl font-extrabold flex items-center gap-2">
            Upcoming{" "}
            <span
              className={`${
                darkMode ? "text-teal-400" : "text-teal-600"
              } transition-colors`}
            >
              Events
            </span>
          </h1>

          <button
            onClick={() => navigate("/add")}
            className={`px-5 py-2.5 rounded-lg shadow-md transition-all font-medium ${
              darkMode
                ? "bg-teal-500 hover:bg-teal-600 text-white"
                : "bg-teal-600 hover:bg-teal-700 text-white"
            }`}
          >
            ➕ Add Event
          </button>
        </div>

        {/* Event Cards */}
        {events.length === 0 ? (
          <p
            className={`text-center text-lg ${
              darkMode ? "text-gray-400" : "text-gray-500"
            }`}
          >
            No events available. Try adding one!
          </p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event) => (
              <div
                key={event._id}
                className={`group p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 relative overflow-hidden border ${
                  darkMode
                    ? "bg-gray-800 border-gray-700"
                    : "bg-white border-gray-100"
                }`}
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h2
                      className={`text-xl font-semibold transition ${
                        darkMode
                          ? "text-gray-100 group-hover:text-teal-400"
                          : "text-gray-800 group-hover:text-teal-600"
                      }`}
                    >
                      {event.name}
                    </h2>
                    <p
                      className={`text-sm ${
                        darkMode ? "text-gray-400" : "text-gray-500"
                      }`}
                    >
                      {new Date(event.date).toLocaleDateString()}
                    </p>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(event._id);
                    }}
                    className={`text-xs px-3 py-1.5 rounded-md font-medium transition-colors ${
                      darkMode
                        ? "bg-gray-700 text-red-400 hover:bg-red-500 hover:text-white"
                        : "bg-gray-100 text-red-600 hover:bg-red-600 hover:text-white"
                    }`}
                    title="Delete Event"
                  >
                    Delete
                  </button>
                </div>

                <div
                  onClick={() => navigate("/book", { state: { event } })}
                  className="cursor-pointer space-y-2"
                >
                  <p
                    className={`${
                      darkMode ? "text-gray-300" : "text-gray-600"
                    }`}
                  >
                    -> <span className="font-medium">{event.location}</span>
                  </p>

                  <p
                    className={`text-sm ${
                      darkMode ? "text-gray-400" : "text-gray-500"
                    }`}
                  >
                    Seats:{" "}
                    <span
                      className={`font-medium ${
                        darkMode ? "text-teal-400" : "text-teal-600"
                      }`}
                    >
                      {event.bookedSeats}
                    </span>{" "}
                    / {event.totalSeats}
                  </p>

                  <p
                    className={`text-sm leading-relaxed ${
                      darkMode ? "text-gray-300" : "text-gray-700"
                    }`}
                  >
                    {event.description || "No description available."}
                  </p>
                </div>

                {/* Hover Accent Border */}
                <div
                  className={`absolute inset-0 border-2 border-transparent rounded-2xl transition-all duration-300 pointer-events-none ${
                    darkMode
                      ? "group-hover:border-teal-500"
                      : "group-hover:border-teal-400"
                  }`}
                ></div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default EventList;
