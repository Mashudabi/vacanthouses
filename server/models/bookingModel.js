/* ==========================================================
   Booking Model
   Handles user bookings / investments on Vacant Houses
   ========================================================== */

import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // references user in auth model
      required: true,
    },
    house: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "House", // references a house in houses model
      required: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 1,
    },
    phoneNumber: {
      type: String,
      required: true,
      match: /^254\d{9}$/, // validates Kenya number format
    },
    bookingStatus: {
      type: String,
      enum: ["Pending", "Confirmed", "Cancelled", "Completed"],
      default: "Pending",
    },
    paymentStatus: {
      type: String,
      enum: ["Pending", "Paid", "Failed"],
      default: "Pending",
    },
    transactionId: {
      type: String,
    },
    checkInDate: {
      type: Date,
    },
    checkOutDate: {
      type: Date,
    },
    mpesaReceiptNumber: {
      type: String,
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

// Update updatedAt automatically before saving
bookingSchema.pre("save", function (next) {
  this.updatedAt = Date.now();
  next();
});

export default mongoose.model("Booking", bookingSchema);
