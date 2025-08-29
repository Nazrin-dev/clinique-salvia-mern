import mongoose from "mongoose";

const BlogSchema = new mongoose.Schema(
  {
    title:   { type: String, required: true, trim: true },
    summary: { type: String, required: true, trim: true },
    content: { type: String, required: true },
    coverUrl:{ type: String, default: "" },   
    tags:    [{ type: String }]
  },
  { timestamps: true }
);

export default mongoose.model("Blog", BlogSchema);
