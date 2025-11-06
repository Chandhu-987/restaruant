import mongoose from "mongoose";
import Reservation from "../models/reservationModel.js";

const memoryReservations = [];

export const listReservations = async (_req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      const sorted = [...memoryReservations].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      return res.json(sorted);
    }
    const rows = await Reservation.find().sort({ createdAt: -1 });
    return res.json(rows);
  } catch (err) {
    return res.status(500).json({ message: "Failed to fetch reservations", error: err.message });
  }
};

export const createReservation = async (req, res) => {
  try {
    const reservationData = req.body;
    if (!reservationData.name || !reservationData.email || !reservationData.type) {
      return res.status(400).json({ message: "Missing required fields" });
    }
    
    if (mongoose.connection.readyState !== 1) {
      const now = new Date().toISOString();
      const row = {
        _id: `mem_${Date.now()}`,
        ...reservationData,
        status: "pending",
        createdAt: now,
        updatedAt: now,
      };
      memoryReservations.push(row);
      return res.status(201).json(row);
    }
    const row = await Reservation.create(reservationData);
    return res.status(201).json(row);
  } catch (err) {
    return res.status(400).json({ message: "Failed to create reservation", error: err.message });
  }
};

export const updateReservationStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const valid = ["pending", "confirmed", "completed", "cancelled"];
    if (!valid.includes(status)) return res.status(400).json({ message: "Invalid status" });
    if (mongoose.connection.readyState !== 1) {
      const idx = memoryReservations.findIndex((r) => r._id === id);
      if (idx === -1) return res.status(404).json({ message: "Reservation not found" });
      memoryReservations[idx] = { ...memoryReservations[idx], status, updatedAt: new Date().toISOString() };
      return res.json(memoryReservations[idx]);
    }
    const updated = await Reservation.findByIdAndUpdate(id, { status }, { new: true });
    if (!updated) return res.status(404).json({ message: "Reservation not found" });
    return res.json(updated);
  } catch (err) {
    return res.status(400).json({ message: "Failed to update reservation status", error: err.message });
  }
};

export const deleteReservation = async (req, res) => {
  try {
    const { id } = req.params;
    if (mongoose.connection.readyState !== 1) {
      const idx = memoryReservations.findIndex((r) => r._id === id);
      if (idx === -1) return res.status(404).json({ message: "Reservation not found" });
      const removed = memoryReservations.splice(idx, 1)[0];
      return res.json(removed);
    }
    const removed = await Reservation.findByIdAndDelete(id);
    if (!removed) return res.status(404).json({ message: "Reservation not found" });
    return res.json(removed);
  } catch (err) {
    return res.status(400).json({ message: "Failed to delete reservation", error: err.message });
  }
};

export const getReservationsByEmail = async (req, res) => {
  try {
    const { email } = req.params;
    if (mongoose.connection.readyState !== 1) {
      const userReservations = memoryReservations.filter(r => r.email === email).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      return res.json(userReservations);
    }
    const reservations = await Reservation.find({ email }).sort({ createdAt: -1 });
    return res.json(reservations);
  } catch (err) {
    return res.status(500).json({ message: "Failed to fetch reservations", error: err.message });
  }
};
