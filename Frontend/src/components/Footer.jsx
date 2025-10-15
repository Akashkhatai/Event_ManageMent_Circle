import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-indigo-700 to-blue-600 text-white py-4 px-6 mt-10">
      <div className="flex flex-col md:flex-row justify-between items-center">
        {/* Left Section */}
        <p className="text-sm">
          © {new Date().getFullYear()} Event Management Circle. All rights reserved.
        </p>

        {/* Right Section */}
        <div className="flex gap-4 mt-3 md:mt-0 text-sm">
          <Link
            to="/about"
            className="hover:text-yellow-300 transition duration-200"
          >
            About
          </Link>
          <Link
            to="/contact"
            className="hover:text-yellow-300 transition duration-200"
          >
            Contact
          </Link>
          <Link
            to="/x"
            className="hover:text-yellow-300 transition duration-200"
          >
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
