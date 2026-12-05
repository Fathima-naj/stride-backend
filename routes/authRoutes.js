
import express from "express";

import {
  register,
  verifyEmailOTP,
  login,
  logout,
  getMe,
  forgotPassword,
  verifyResetOTP,
  resetPassword,
} from "../controllers/authController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", register);
router.post("/verify-otp", verifyEmailOTP);
router.post("/login", login);
router.post("/logout", logout);
router.post("/forgot-password", forgotPassword);

router.post("/verify-reset-otp", verifyResetOTP);

router.post("/reset-password", resetPassword);

router.get("/me", protect, getMe);

export default router;
