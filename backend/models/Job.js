import mongoose from "mongoose";

const jobSchema = new mongoose.Schema({
  title: { type: String, required: true },       // E.g., "Geotechnical Engineer"
  dept: { type: String, required: true },        // E.g., "Engineering"
  loc: { type: String, required: true },         // E.g., "Lucknow, India"
  type: { type: String, required: true },        // E.g., "Full-Time"
  exp: { type: String, required: true },         // E.g., "3-5 Years"
  desc: { type: String, required: true }         // Job description / requirements text
}, { timestamps: true });

export default mongoose.model("Job", jobSchema);
