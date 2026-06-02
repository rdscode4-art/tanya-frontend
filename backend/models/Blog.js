import mongoose from "mongoose";

const blogSchema = new mongoose.Schema({
  title: { type: String, required: true },
  tag: { type: String, required: true },       // E.g., "Geophysics"
  meta: { type: String, required: true },      // E.g., "June 10, 2025 · Engineering"
  img: { type: String, default: "" },          // Dynamic image
  link: { type: String, default: "#" },
  content: { type: String, default: "" }       // Full text content
}, { timestamps: true });

export default mongoose.model("Blog", blogSchema);
