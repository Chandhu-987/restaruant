import express from "express";
import { listOrders, createOrder, updateStatus, deleteOrder, getOrdersByEmail } from "../controllers/orderController.js";
import auth from "../middleware/authMiddleware.js";

const router = express.Router();

const requireAuth = process.env.ENABLE_AUTH !== 'false';
if (requireAuth) router.use(auth);

router.get("/", listOrders);
router.get("/user/:email", getOrdersByEmail);
router.post("/", createOrder);
router.patch("/:id/status", updateStatus);
router.delete("/:id", deleteOrder);

export default router;
