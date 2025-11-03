/* ==========================================================
   User Model
   Handles user accounts, authentication & profile info
   Vacant Houses Platform
   ========================================================== */

import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
      minlength: 3,
    },
    email: {
      type: String,
      required: [true, "Email address is required"],
      unique: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Please provide a valid email address"],
    },
    phoneNumber: {
      type: String,
      required: [true, "Phone number is required"],
      unique: true,
      match: [/^254\d{9}$/, "Enter phone in format 2547XXXXXXXX"],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: 6,
    },
    profilePic: {
      type: String,
      default: "https://res.cloudinary.com/demo/image/upload/v1698300000/default-user.png",
    },
    verified: {
      type: Boolean,
      default: false,
    },
    verificationCode: {
      type: String, // temporary code sent to email/phone
    },
    resetPasswordCode: {
      type: String, // used for "Forgot Password"
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

//
// 🔒 PASSWORD SECURITY
//
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();

  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    this.updatedAt = Date.now();
    next();
  } catch (error) {
    return next(error);
  }
});

//
// ✅ Password verification helper
//
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

//
// 📧 Generate verification code
//
userSchema.methods.generateVerificationCode = function () {
  const code = Math.floor(100000 + Math.random() * 900000).toString(); // 6-digit code
  this.verificationCode = code;
  return code;
};

//
// 🔁 Generate reset password code
//
userSchema.methods.generateResetCode = function () {
  const code = Math.floor(100000 + Math.random() * 900000).toString();
  this.resetPasswordCode = code;
  return code;
};

export default mongoose.model("User", userSchema);
