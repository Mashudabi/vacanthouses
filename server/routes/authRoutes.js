/* ==========================================================
   Auth Routes
   Handles all authentication endpoints
   (Signup, Login, Verify, Forgot Password, Reset Password)
   ========================================================== */

import express from "express";
import {
  registerUser,
  loginUser,
  verifyUser,
  resendVerificationCode,
  forgotPassword,
  resetPassword,
  getProfile,
  updateProfile,
} from "../controllers/authcontroller.js";
import { protect } from "../middleware/authmiddleware.js";

const router = express.Router();

//
// 🧾 Public routes
//
router.post("/signup", registerUser);            // Register new user
router.post("/login", loginUser);                // Login existing user
router.post("/verify", verifyUser);              // Verify account via code
router.post("/resend-code", resendVerificationCode); // Resend verification code
router.post("/forgot-password", forgotPassword); // Forgot password
router.post("/reset-password", resetPassword);   // Reset password with code

//
// 🔒 Protected routes (require JWT authentication)
//
router.get("/profile", protect, getProfile);     // Get logged-in user profile
router.put("/profile", protect, updateProfile);  // Update name, pic, phone, etc.

export default router;
