import mongoose from "mongoose";

export const DoctorSchema = new mongoose.Schema(
  {
    name: String,
    specialty: String,
    slots: [String], 
  },
  { timestamps: true }
);
