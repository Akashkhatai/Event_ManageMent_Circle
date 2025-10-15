import { BrowserRouter, Routes, Route } from "react-router-dom";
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
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen bg-gray-900 text-gray-100">
        {/* Header */}
        <Header />

        {/* Page Content */}

        
        <main className="flex-grow p-4">
          <Routes>
            <Route path="/" element={<EventList />} />
            <Route path="/book" element={<BookingForm />} />
            <Route path="/confirmation" element={<ConfirmationPage />} />
            <Route path="/add" element={<AddEvent />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/x" element={<X />} />
          </Routes>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
