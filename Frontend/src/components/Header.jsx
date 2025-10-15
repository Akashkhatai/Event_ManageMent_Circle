import React from "react";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();

  return (
    <header className="bg-gray-900 text-white shadow-md py-4 px-8 flex justify-between items-center">
      {/* Logo / Title */}
      <h1
        onClick={() => navigate("/")}
        className="text-2xl font-bold cursor-pointer hover:text-blue-400 transition duration-200"
      >
        Event Management Circle
      </h1>

      {/* Navigation Links */}
      <div className="flex gap-6 items-center">
        <button
          onClick={() => navigate("/")}
          className="hover:text-blue-400 transition duration-200"
        >
          Home
        </button>
        <button
          onClick={() => navigate("/add")}
          className="hover:text-blue-400 transition duration-200"
        >
          Add Event
        </button>
      </div>
    </header>
  );
};

export default Header;
