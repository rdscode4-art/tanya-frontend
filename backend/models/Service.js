import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema({
  num: { type: String, required: true },
  title: { type: String, required: true },
  desc: { type: String, required: true },
  img: { type: String, default: "" } // Serves as the dynamic image URL or path
}, { timestamps: true });

export default mongoose.model("Service", serviceSchema);
