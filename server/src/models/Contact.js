import mongoose from "mongoose";

const ContactSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: String,
    subject: String,
    message: { type: String, required: true },
    isRead: { type: Boolean, default: false },
    userAgent: String,
    ip: String,
  },
  { timestamps: true }
);

export default mongoose.model("Contact", ContactSchema);
