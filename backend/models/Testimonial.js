import mongoose from "mongoose";

const testimonialSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String, required: true },       // E.g., "Director, Infrastructure Corp"
  text: { type: String, required: true },
  img: { type: String, default: "" }            // Client photo
}, { timestamps: true });

export default mongoose.model("Testimonial", testimonialSchema);
