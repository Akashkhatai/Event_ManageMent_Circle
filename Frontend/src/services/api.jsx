import axios from "axios";

const API_URL = "http://localhost:5000/api";

// Get all events
export const getEvents = () => axios.get(`${API_URL}/events`);

// Get single event
export const getEventById = (id) => axios.get(`${API_URL}/events/${id}`);

// Add new event
export const addEvent = (data) => axios.post(`${API_URL}/events`, data);

// Book seats
export const bookSeats = (data) => axios.post(`${API_URL}/bookings`, data);

// Delete event
export const deleteEvent = (id) => axios.delete(`${API_URL}/events/${id}`);
