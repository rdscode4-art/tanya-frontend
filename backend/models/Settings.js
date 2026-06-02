import mongoose from "mongoose";

const settingsSchema = new mongoose.Schema({
  // Dynamic stats count
  experienceYears: { type: String, default: "15+" },
  projectsCompleted: { type: String, default: "500+" },
  esteemedClients: { type: String, default: "50+" },
  serviceDomains: { type: String, default: "8+" },
  
  // Dynamic contact points
  contactPhone: { type: String, default: "7007097850" },
  contactEmail: { type: String, default: "info@tdemsgroup.com" },
  officeAddress: { type: String, default: "Lucknow, Uttar Pradesh, India" }
}, { timestamps: true });

export default mongoose.model("Settings", settingsSchema);
