import express from "express";
import auth from "../middleware/authMiddleware.js";
import {
  listReservations,
  createReservation,
  updateReservationStatus,
  deleteReservation,
  getReservationsByEmail,
} from "../controllers/reservationController.js";

const router = express.Router();

const requireAuth = process.env.ENABLE_AUTH !== 'false';
if (requireAuth) router.use(auth);

router.get("/", listReservations);
router.get("/user/:email", getReservationsByEmail);
router.post("/", createReservation);
router.patch("/:id/status", updateReservationStatus);
router.delete("/:id", deleteReservation);

export default router;
