import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import EventList from "./components/EventList";
import BookingForm from "./components/BookingForm";
import ConfirmationPage from "./components/ConfirmationPage";
import AddEvent from "./components/AddEvent";
import Header from "./components/Header";
import Footer from "./components/Footer";
import About from "./components/About";
import Contact from "./components/Contact";
import X from "./components/X";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  // Optional: persist theme
  useEffect(() => {
    const savedTheme = localStorage.getItem("darkMode") === "true";
    setDarkMode(savedTheme);
  }, []);

  useEffect(() => {
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  return (
    <BrowserRouter>
      <div
        className={`flex flex-col min-h-screen transition-colors duration-500 ${
          darkMode
            ? "bg-gray-900 text-gray-100"
            : "bg-gradient-to-br from-gray-50 to-amber-50 text-gray-900"
        }`}
      >
        {/* ✅ Pass theme props to Header */}
        <Header darkMode={darkMode} setDarkMode={setDarkMode} />

        {/* Page Content */}
        <div className="flex-grow p-4">
          <Routes>
            <Route path="/" element={<EventList darkMode={darkMode} />} />
            <Route path="/book" element={<BookingForm darkMode={darkMode} />} />
            <Route
              path="/confirmation"
              element={<ConfirmationPage darkMode={darkMode} />}
            />
            <Route path="/add" element={<AddEvent darkMode={darkMode} />} />
            <Route path="/about" element={<About darkMode={darkMode} />} />
            <Route path="/contact" element={<Contact darkMode={darkMode} />} />
            <Route path="/x" element={<X darkMode={darkMode} />} />
          </Routes>
        </div>

        <Footer darkMode={darkMode} />
      </div>
    </BrowserRouter>
  );
}

export default App;
