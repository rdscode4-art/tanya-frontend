import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  cat: { type: String, required: true }, // Category
  img: { type: String, default: "" },  // Dynamic image
  featured: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model("Project", projectSchema);
