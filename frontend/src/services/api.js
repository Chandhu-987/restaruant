import axios from "axios";

const API_ROOT = (process.env.REACT_APP_API_URL || "http://localhost:5000").replace(/\/+$/, "");
const API_BASE = `${API_ROOT}/api`;

export const api = axios.create({
  baseURL: API_BASE,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export async function signup(payload) {
  const { data } = await api.post("/auth/signup", payload);
  return data;
}

export async function login(payload) {
  const { data } = await api.post("/auth/login", payload);
  return data;
}

// Order APIs
export async function createOrder(orderData) {
  const { data } = await api.post("/orders", orderData);
  return data;
}

export async function getOrdersByEmail(email) {
  const { data } = await api.get(`/orders/user/${email}`);
  return data;
}

// Reservation APIs
export async function createReservation(reservationData) {
  const { data } = await api.post("/reservations", reservationData);
  return data;
}

export async function getReservationsByEmail(email) {
  const { data } = await api.get(`/reservations/user/${email}`);
  return data;
}
