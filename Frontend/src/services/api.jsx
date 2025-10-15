import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:5000/api" });



export const getEvents = () => API.get("/events");
export const getEventById = (id) => API.get(`/events/${id}`);
export const addEvent = (data) => API.post("/events", data);
export const deleteEvent = (id) => API.delete(`/events/${id}`);
export const bookSeats = (data) => API.post("/bookings", data);
