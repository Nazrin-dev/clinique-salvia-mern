import mongoose from "mongoose";
import react from "react";

export const AppointmentSchema = new mongoose.Schema(
  {
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    doctorId:  { type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required: true },
    slot: { type: String, required: true },
    reason: String,
    status: { type: String, enum: ["pending","confirmed","cancelled"], default: "pending" },
  },
  { timestamps: true }
);
