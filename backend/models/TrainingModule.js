import mongoose from "mongoose";

const trainingModuleSchema = new mongoose.Schema({
  title: { type: String, required: true },
  desc: { type: String, default: "" },
  img: { type: String, default: "" },
  order: { type: Number, default: 0 },
}, { timestamps: true });

export default mongoose.model("TrainingModule", trainingModuleSchema);
