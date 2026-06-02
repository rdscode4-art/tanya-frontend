import mongoose from "mongoose";

const clientSchema = new mongoose.Schema({
  name: { type: String, required: true },
  img: { type: String, default: "" },          // Client Logo dynamic image
  featured: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.model("Client", clientSchema);
