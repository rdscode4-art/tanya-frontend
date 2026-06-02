import express from "express";
import mongoose from "mongoose";
import dns from "dns";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";
import multer from "multer";

// Import models
import Service from "./models/Service.js";
import Project from "./models/Project.js";
import Blog from "./models/Blog.js";
import Job from "./models/Job.js";
import Testimonial from "./models/Testimonial.js";
import Client from "./models/Client.js";
import Inquiry from "./models/Inquiry.js";
import Settings from "./models/Settings.js";
import GeophysicsMethod from "./models/GeophysicsMethod.js";
import TrainingModule from "./models/TrainingModule.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Setup CORS
app.use(cors({
  origin: [
    "http://localhost:5173", "http://localhost:5174", "http://localhost:5175",
    "http://localhost:5176", "http://localhost:5177", "http://localhost:5178",
    "http://127.0.0.1:5173", "http://127.0.0.1:5174", "http://127.0.0.1:5177"
  ],
  credentials: true
}));

app.use(express.json());

// Set up directory variables for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir);
}
app.use("/uploads", express.static(uploadsDir));

// Multer storage engine configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});
const upload = multer({ storage });

// Database Connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("SUCCESS: Connected to MongoDB Atlas cluster!"))
  .catch((err) => console.error("ERROR connecting to MongoDB Atlas:", err));

// ── GLOBAL SETTINGS API ──
app.get("/api/settings", async (req, res) => {
  try {
    let settings = await Settings.findOne();
    if (!settings) {
      settings = await Settings.create({});
    }
    res.json(settings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put("/api/settings", async (req, res) => {
  try {
    let settings = await Settings.findOne();
    if (!settings) {
      settings = await Settings.create(req.body);
    } else {
      settings = await Settings.findByIdAndUpdate(settings._id, req.body, { new: true });
    }
    res.json(settings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ── SERVICES API ──
app.get("/api/services", async (req, res) => {
  try {
    const services = await Service.find().sort({ num: 1 });
    res.json(services);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/services", upload.single("image"), async (req, res) => {
  try {
    const { num, title, desc } = req.body;
    const img = req.file ? `/uploads/${req.file.filename}` : "";
    const service = await Service.create({ num, title, desc, img });
    res.status(201).json(service);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put("/api/services/:id", upload.single("image"), async (req, res) => {
  try {
    const { num, title, desc } = req.body;
    const updateData = { num, title, desc };
    if (req.file) {
      updateData.img = `/uploads/${req.file.filename}`;
    }
    const service = await Service.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json(service);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete("/api/services/:id", async (req, res) => {
  try {
    await Service.findByIdAndDelete(req.params.id);
    res.json({ message: "Service deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ── PROJECTS API ──
app.get("/api/projects", async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/projects", upload.single("image"), async (req, res) => {
  try {
    const { title, cat, featured } = req.body;
    const img = req.file ? `/uploads/${req.file.filename}` : "";
    const project = await Project.create({ title, cat, featured: featured === "true", img });
    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put("/api/projects/:id", upload.single("image"), async (req, res) => {
  try {
    const { title, cat, featured } = req.body;
    const updateData = { title, cat, featured: featured === "true" };
    if (req.file) {
      updateData.img = `/uploads/${req.file.filename}`;
    }
    const project = await Project.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json(project);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete("/api/projects/:id", async (req, res) => {
  try {
    await Project.findByIdAndDelete(req.params.id);
    res.json({ message: "Project deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ── BLOGS API ──
app.get("/api/blogs", async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/blogs", upload.single("image"), async (req, res) => {
  try {
    const { title, tag, meta, content, link } = req.body;
    const img = req.file ? `/uploads/${req.file.filename}` : "";
    const blog = await Blog.create({ title, tag, meta, content, link, img });
    res.status(201).json(blog);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put("/api/blogs/:id", upload.single("image"), async (req, res) => {
  try {
    const { title, tag, meta, content, link } = req.body;
    const updateData = { title, tag, meta, content, link };
    if (req.file) {
      updateData.img = `/uploads/${req.file.filename}`;
    }
    const blog = await Blog.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json(blog);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete("/api/blogs/:id", async (req, res) => {
  try {
    await Blog.findByIdAndDelete(req.params.id);
    res.json({ message: "Blog deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ── CAREERS/JOBS API ──
app.get("/api/jobs", async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/jobs", async (req, res) => {
  try {
    const job = await Job.create(req.body);
    res.status(201).json(job);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put("/api/jobs/:id", async (req, res) => {
  try {
    const job = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(job);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete("/api/jobs/:id", async (req, res) => {
  try {
    await Job.findByIdAndDelete(req.params.id);
    res.json({ message: "Job deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ── TESTIMONIALS API ──
app.get("/api/testimonials", async (req, res) => {
  try {
    const testimonials = await Testimonial.find().sort({ createdAt: -1 });
    res.json(testimonials);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/testimonials", upload.single("image"), async (req, res) => {
  try {
    const { name, role, text } = req.body;
    const img = req.file ? `/uploads/${req.file.filename}` : "";
    const testimonial = await Testimonial.create({ name, role, text, img });
    res.status(201).json(testimonial);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put("/api/testimonials/:id", upload.single("image"), async (req, res) => {
  try {
    const { name, role, text } = req.body;
    const updateData = { name, role, text };
    if (req.file) {
      updateData.img = `/uploads/${req.file.filename}`;
    }
    const testimonial = await Testimonial.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json(testimonial);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete("/api/testimonials/:id", async (req, res) => {
  try {
    await Testimonial.findByIdAndDelete(req.params.id);
    res.json({ message: "Testimonial deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ── CLIENTS API ──
app.get("/api/clients", async (req, res) => {
  try {
    const clients = await Client.find().sort({ createdAt: -1 });
    res.json(clients);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/clients", upload.single("image"), async (req, res) => {
  try {
    const { name, featured } = req.body;
    const img = req.file ? `/uploads/${req.file.filename}` : "";
    const client = await Client.create({ name, featured: featured !== "false", img });
    res.status(201).json(client);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put("/api/clients/:id", upload.single("image"), async (req, res) => {
  try {
    const { name, featured } = req.body;
    const updateData = { name, featured: featured !== "false" };
    if (req.file) {
      updateData.img = `/uploads/${req.file.filename}`;
    }
    const client = await Client.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json(client);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete("/api/clients/:id", async (req, res) => {
  try {
    await Client.findByIdAndDelete(req.params.id);
    res.json({ message: "Client deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ── CONTACT INQUIRIES API ──
app.get("/api/inquiries", async (req, res) => {
  try {
    const inquiries = await Inquiry.find().sort({ createdAt: -1 });
    res.json(inquiries);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/inquiries", async (req, res) => {
  try {
    const inquiry = await Inquiry.create(req.body);
    res.status(201).json(inquiry);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete("/api/inquiries/:id", async (req, res) => {
  try {
    await Inquiry.findByIdAndDelete(req.params.id);
    res.json({ message: "Inquiry deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ── GEOPHYSICS METHODS API ──
app.get("/api/geophysics", async (req, res) => {
  try {
    const methods = await GeophysicsMethod.find().sort({ num: 1 });
    res.json(methods);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/geophysics", upload.single("image"), async (req, res) => {
  try {
    const { num, title, desc, fullDesc, equipment, tag, order } = req.body;
    // applications[] sent as repeated form fields
    let applications = req.body["applications[]"] || req.body.applications || [];
    if (typeof applications === "string") applications = applications.split(",").map(a => a.trim()).filter(Boolean);
    if (!Array.isArray(applications)) applications = [applications].filter(Boolean);
    const img = req.file ? `/uploads/${req.file.filename}` : "";
    const method = await GeophysicsMethod.create({ num, title, desc, fullDesc, applications, equipment, tag, img, order: Number(order) || 0 });
    res.status(201).json(method);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put("/api/geophysics/:id", upload.single("image"), async (req, res) => {
  try {
    const { num, title, desc, fullDesc, equipment, tag, order } = req.body;
    let applications = req.body["applications[]"] || req.body.applications || [];
    if (typeof applications === "string") applications = applications.split(",").map(a => a.trim()).filter(Boolean);
    if (!Array.isArray(applications)) applications = [applications].filter(Boolean);
    const updateData = { num, title, desc, fullDesc, applications, equipment, tag, order: Number(order) || 0 };
    if (req.file) updateData.img = `/uploads/${req.file.filename}`;
    const method = await GeophysicsMethod.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json(method);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete("/api/geophysics/:id", async (req, res) => {
  try {
    await GeophysicsMethod.findByIdAndDelete(req.params.id);
    res.json({ message: "Geophysics method deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ── TRAINING MODULES API ──
app.get("/api/training", async (req, res) => {
  try {
    const modules = await TrainingModule.find().sort({ order: 1 });
    res.json(modules);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/training", upload.single("image"), async (req, res) => {
  try {
    const { title, desc, order } = req.body;
    const img = req.file ? `/uploads/${req.file.filename}` : "";
    const module = await TrainingModule.create({ title, desc, img, order: order || 0 });
    res.status(201).json(module);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put("/api/training/:id", upload.single("image"), async (req, res) => {
  try {
    const { title, desc, order } = req.body;
    const updateData = { title, desc, order };
    if (req.file) updateData.img = `/uploads/${req.file.filename}`;
    const module = await TrainingModule.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json(module);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete("/api/training/:id", async (req, res) => {
  try {
    await TrainingModule.findByIdAndDelete(req.params.id);
    res.json({ message: "Training module deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ── ESTEEMED CLIENTS (text-only) API ──
// Note: /api/clients already handles this — clients with or without images

// Start express server
app.listen(PORT, () => {
  console.log(`SUCCESS: TDEMS API Server running on port ${PORT}`);
});
