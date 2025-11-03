/* ==========================================================
   User Routes
   Handles user management and profile operations
   for Vacant Houses platform
   ========================================================== */

import express from "express";
import {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  uploadProfilePicture,
} from "../controllers/usercontroller.js";
import { protect } from "../middleware/authmiddleware.js";

const router = express.Router();

//
// 👥 Protected routes (requires JWT token)
//
router.get("/", protect, getAllUsers);              // Admin or verified users — get all users
router.get("/:id", protect, getUserById);           // Get a specific user by ID
router.put("/:id", protect, updateUser);            // Update user info
router.delete("/:id", protect, deleteUser);         // Delete a user account
router.post("/upload-profile", protect, uploadProfilePicture); // Update / upload profile picture

export default router;
