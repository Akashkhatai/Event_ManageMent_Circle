import React from "react";
import { useNavigate } from "react-router-dom";

const Header = ({ darkMode, setDarkMode }) => {
  const navigate = useNavigate();

  return (
    <header
      className={`shadow-md py-4 px-8 flex justify-between items-center transition-all duration-500 ${
        darkMode
          ? "bg-gray-800 text-white"
          : "bg-gradient-to-r from-blue-600 to-indigo-700 text-white"
      }`}
    >
      <h1
        onClick={() => navigate("/")}
        className="text-2xl font-bold cursor-pointer hover:text-yellow-300 transition duration-200"
      >
        Event Management Circle
      </h1>

      <div className="flex gap-6 items-center">
        <button
          onClick={() => navigate("/")}
          className="hover:text-yellow-300 transition duration-200"
        >
          Home
        </button>
        <button
          onClick={() => navigate("/add")}
          className="hover:text-yellow-300 transition duration-200"
        >
          Add Event
        </button>

        {/* 🌗 Theme Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`px-3 py-1 rounded-md font-medium border transition-all ${
            darkMode
              ? "bg-gray-700 border-gray-500 hover:bg-gray-600 text-yellow-300"
              : "bg-white border-gray-300 text-gray-800 hover:bg-gray-100"
          }`}
        >
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>
      </div>
    </header>
  );
};

export default Header;
