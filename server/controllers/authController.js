/* ==========================================================
   Vacant Houses — Auth Controller
   Handles user signup, login, verification, and reset
   Author: Mashud
   ========================================================== */

import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import sendEmail from "../utils/sendEmail.js"; // utility for email code
import dotenv from "dotenv";

dotenv.config();

// Helper to generate JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

/* ----------------------------
   SIGNUP
---------------------------- */
export const signup = async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    if (!name || !email || !phone || !password)
      return res.status(400).json({ message: "All fields are required." });

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: "User already exists." });

    // Hash password
    const hashed = await bcrypt.hash(password, 10);

    // Create user (unverified)
    const verificationCode = Math.floor(100000 + Math.random() * 900000);
    const user = await User.create({
      name,
      email,
      phone,
      password: hashed,
      verificationCode,
    });

    // Send verification code via email
    await sendEmail(email, `Your Vacant Houses verification code is ${verificationCode}`);

    res.status(201).json({
      message: "Verification code sent to email.",
      email,
    });
  } catch (error) {
    console.error("Signup error:", error.message);
    res.status(500).json({ message: "Server error during signup." });
  }
};

/* ----------------------------
   VERIFY ACCOUNT
---------------------------- */
export const verifyAccount = async (req, res) => {
  try {
    const { email, code } = req.body;
    const user = await User.findOne({ email });

    if (!user) return res.status(404).json({ message: "User not found." });
    if (user.verified) return res.json({ message: "User already verified." });

    if (user.verificationCode !== parseInt(code))
      return res.status(400).json({ message: "Invalid verification code." });

    user.verified = true;
    user.verificationCode = null;
    await user.save();

    res.json({ message: "Account verified successfully." });
  } catch (error) {
    console.error("Verification error:", error.message);
    res.status(500).json({ message: "Verification failed." });
  }
};

/* ----------------------------
   LOGIN
---------------------------- */
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user) return res.status(400).json({ message: "User not found." });
    if (!user.verified) return res.status(401).json({ message: "Please verify your account." });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: "Incorrect password." });

    const token = generateToken(user._id);

    res.json({
      message: "Login successfu
