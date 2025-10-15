import { BrowserRouter, Routes, Route } from "react-router-dom";
import EventList from "./components/EventList";
import BookingForm from "./components/BookingForm";
import ConfirmationPage from "./components/ConfirmationPage";
import AddEvent from "./components/AddEvent"; // 👈 import this
import Header from "./components/Header";

function App() {
  Header
  return (
    <>
    <BrowserRouter>
    <Header />
      <Routes>
        <Route path="/" element={<EventList />} />
        <Route path="/book" element={<BookingForm />} />
        <Route path="/confirmation" element={<ConfirmationPage />} />
        <Route path="/add" element={<AddEvent />} /> {/* 👈 new route */}
      </Routes>
    </BrowserRouter>
    </>
  );
}

export default App;
