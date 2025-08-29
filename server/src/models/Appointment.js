import mongoose from "mongoose";

const schema = new mongoose.Schema({
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: "Patient", required: true },
  doctorId:  { type: String, required: true },
  date:      { type: Date,   required: true },
  time:      { type: String, required: true },
  note:      { type: String, default: "" },
}, { timestamps: true });

export default mongoose.models.Appointment
  || mongoose.model("Appointment", schema);
