import mongoose from "mongoose";
import Order from "../models/orderModel.js";

// In-memory fallback store when DB is not connected
const memoryOrders = [];

export const listOrders = async (_req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      const sorted = [...memoryOrders].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      return res.json(sorted);
    }
    const orders = await Order.find().sort({ createdAt: -1 });
    return res.json(orders);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch orders", error: err.message });
  }
};

export const createOrder = async (req, res) => {
  try {
    const { email, items } = req.body;
    const total = (items || []).reduce((sum, it) => sum + (it.price || 0) * (it.qty || 0), 0);
    if (mongoose.connection.readyState !== 1) {
      const now = new Date().toISOString();
      const order = {
        _id: `mem_${Date.now()}`,
        email,
        items: items || [],
        total,
        status: "pending",
        createdAt: now,
        updatedAt: now,
      };
      memoryOrders.push(order);
      return res.status(201).json(order);
    }
    const order = await Order.create({ email, items, total });
    return res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ message: "Failed to create order", error: err.message });
  }
};

export const updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const valid = ["pending", "confirmed", "delivered", "cancelled"];
    if (!valid.includes(status)) return res.status(400).json({ message: "Invalid status" });
    if (mongoose.connection.readyState !== 1) {
      const idx = memoryOrders.findIndex((o) => o._id === id);
      if (idx === -1) return res.status(404).json({ message: "Order not found" });
      memoryOrders[idx] = { ...memoryOrders[idx], status, updatedAt: new Date().toISOString() };
      return res.json(memoryOrders[idx]);
    }
    const updated = await Order.findByIdAndUpdate(id, { status }, { new: true });
    if (!updated) return res.status(404).json({ message: "Order not found" });
    return res.json(updated);
  } catch (err) {
    res.status(400).json({ message: "Failed to update status", error: err.message });
  }
};

export const deleteOrder = async (req, res) => {
  try {
    const { id } = req.params;
    if (mongoose.connection.readyState !== 1) {
      const idx = memoryOrders.findIndex((o) => o._id === id);
      if (idx === -1) return res.status(404).json({ message: "Order not found" });
      const removed = memoryOrders.splice(idx, 1)[0];
      return res.json(removed);
    }
    const removed = await Order.findByIdAndDelete(id);
    if (!removed) return res.status(404).json({ message: "Order not found" });
    return res.json(removed);
  } catch (err) {
    res.status(400).json({ message: "Failed to delete order", error: err.message });
  }
};

export const getOrdersByEmail = async (req, res) => {
  try {
    const { email } = req.params;
    if (mongoose.connection.readyState !== 1) {
      const userOrders = memoryOrders.filter(o => o.email === email).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      return res.json(userOrders);
    }
    const orders = await Order.find({ email }).sort({ createdAt: -1 });
    return res.json(orders);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch orders", error: err.message });
  }
};
