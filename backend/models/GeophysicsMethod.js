import mongoose from "mongoose";

const geophysicsMethodSchema = new mongoose.Schema({
  num:          { type: String, required: true },
  title:        { type: String, required: true },
  desc:         { type: String, default: "" },
  fullDesc:     { type: String, default: "" },
  applications: { type: [String], default: [] },
  equipment:    { type: String, default: "" },
  tag:          { type: String, default: "" },
  img:          { type: String, default: "" },
  order:        { type: Number, default: 0 },
}, { timestamps: true });

export default mongoose.model("GeophysicsMethod", geophysicsMethodSchema);
