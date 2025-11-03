/* ==========================================================
   House Model
   Defines each vacant house / plot on Vacant Houses platform
   ========================================================== */

import mongoose from "mongoose";

const houseSchema = new mongoose.Schema(
  {
    plotName: {
      type: String,
      required: true,
      trim: true,
    },
    group: {
      type: String,
      enum: ["Stage", "Chebarus", "Kesses", "Mabs", "Annex"],
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    description: {
      type: String,
      maxlength: 1000,
    },
    images: [
      {
        url: { type: String, required: true },
        caption: { type: String },
      },
    ],
    available: {
      type: Boolean,
      default: true,
    },
    addedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // reference to the admin or house owner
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

// Automatically update 'updatedAt' before each save
houseSchema.pre("save", function (next) {
  this.updatedAt = Date.now();
  next();
});

export default mongoose.model("House", houseSchema);
