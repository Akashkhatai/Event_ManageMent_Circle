import React from "react";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();

  return (
    <header className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-md py-4 px-8 flex justify-between items-center">
      {/* Left Side: Website Title */}
      <h1
        onClick={() => navigate("/")}
        className="text-2xl font-bold cursor-pointer hover:text-yellow-300 transition duration-200"
      >
         Event Management Circle
      </h1>

      {/* Right Side: Navigation Links */}
      <nav className="flex gap-6">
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
      </nav>
    </header>
  );
};

export default Header;
