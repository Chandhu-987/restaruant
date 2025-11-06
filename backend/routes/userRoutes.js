import express from "express";
import { signupUser, loginUser } from "../controllers/userController.js";

const router = express.Router();

// API endpoint for signup
router.post("/signup", signupUser);

// API endpoint for login
router.post("/login", loginUser);

export default router;
