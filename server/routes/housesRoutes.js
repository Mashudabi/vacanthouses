/* ==========================================================
   House Routes
   Handles listing, filtering, and management of houses
   for Vacant Houses platform
   ========================================================== */

import express from "express";
import {
  createHouse,
  getAllHouses,
  getHouseById,
  getHousesByGroup,
  updateHouse,
  deleteHouse,
} from "../controllers/housescontroller.js";
import { protect } from "../middleware/authmiddleware.js";

const router = express.Router();

//
// 🏠 Public routes (view-only)
//
router.get("/", getAllHouses);                     // Get all houses
router.get("/:id", getHouseById);                  // Get a specific house by ID
router.get("/group/:group", getHousesByGroup);     // Get houses by area group (Stage, etc.)

//
// 🔒 Protected routes (for admins or verified users)
//
router.post("/", protect, createHouse);            // Add a new house
router.put("/:id", protect, updateHouse);          // Update existing house
router.delete("/:id", protect, deleteHouse);       // Delete a house

export default router;
