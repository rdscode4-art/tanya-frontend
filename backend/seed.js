import mongoose from "mongoose";
import dotenv from "dotenv";
import dns from "dns";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

// Import models
import Service from "./models/Service.js";
import Project from "./models/Project.js";
import Blog from "./models/Blog.js";
import Job from "./models/Job.js";
import Testimonial from "./models/Testimonial.js";
import Client from "./models/Client.js";
import Settings from "./models/Settings.js";
import GeophysicsMethod from "./models/GeophysicsMethod.js";
import TrainingModule from "./models/TrainingModule.js";

dotenv.config();

// ── Services ──
const servicesData = [
  { num: "01", title: "Engineering Geophysics", desc: "Subsurface investigation using ERT, MASW, GPR and more for infrastructure and construction projects.", img: "" },
  { num: "02", title: "Civil Engineering", desc: "Comprehensive civil engineering solutions from design to execution for roads, bridges and structures.", img: "" },
  { num: "03", title: "Power & Energy", desc: "Sustainable energy solutions for modern infrastructure including solar, transmission and distribution.", img: "" },
  { num: "04", title: "Geotechnical Engineering", desc: "Advanced soil testing, foundation analysis and ground improvement for construction projects.", img: "" },
  { num: "05", title: "Oil & Gas Engineering", desc: "Expert engineering support for exploration, drilling and production across India and abroad.", img: "" },
  { num: "06", title: "Management Services", desc: "Strategic project management and consulting for multidisciplinary engineering firms.", img: "" },
  { num: "07", title: "Survey & Mapping", desc: "High-accuracy topographic and geospatial surveys using total station, GPS and drone technology.", img: "" },
  { num: "08", title: "Infrastructure Development", desc: "End-to-end infrastructure development with resilience, innovation and best engineering practices.", img: "" },
];

// ── Projects ──
const projectsData = [
  { title: "3D Resistivity Imaging Survey", cat: "Geophysics", desc: "Comprehensive ERT survey for subsurface profiling along tunnel alignment.", img: "", featured: true },
  { title: "Bridge Foundation Investigation", cat: "Civil", desc: "Geotechnical investigation for bridge foundation design across river crossings.", img: "", featured: true },
  { title: "Soil Testing & Analysis", cat: "Geotechnical", desc: "Detailed laboratory and field soil testing for highway embankment construction.", img: "", featured: true },
  { title: "Highway Corridor Survey", cat: "Infrastructure", desc: "Topographic survey and geophysical investigation for 4-lane highway development.", img: "", featured: true },
  { title: "Topographic Mapping Project", cat: "Survey", desc: "High-precision topographic survey using total station and GPS for urban planning.", img: "", featured: true },
  { title: "Structural Integrity Assessment", cat: "Structural", desc: "Non-destructive testing for assessment of existing concrete bridge structures.", img: "", featured: true },
  { title: "MASW Seismic Survey", cat: "Geophysics", desc: "Multi-channel analysis of surface waves for soil stiffness profiling at dam site.", img: "", featured: false },
  { title: "Groundwater Investigation", cat: "Geophysics", desc: "Electrical resistivity survey for groundwater exploration in hard rock terrain.", img: "", featured: false },
  { title: "Pile Integrity Testing", cat: "Geotechnical", desc: "Low strain pile integrity testing for quality assurance of driven piles.", img: "", featured: false },
  { title: "GPR Utility Mapping", cat: "Survey", desc: "Ground penetrating radar survey for underground utility detection before excavation.", img: "", featured: false },
  { title: "Dam Safety Evaluation", cat: "Structural", desc: "Comprehensive safety evaluation and seismic hazard assessment for existing dam.", img: "", featured: false },
  { title: "Airport Pavement Survey", cat: "Infrastructure", desc: "Condition assessment of airport runway pavement using GPR and DCP testing.", img: "", featured: false },
];

// ── Blogs ──
const blogsData = [
  {
    title: "3D Resistivity Imaging for Infrastructure",
    tag: "Geophysics",
    meta: "June 10, 2025 · Engineering",
    img: "",
    content: "Detailed guide on 3D electrical resistivity imaging (ERT) for subsurface modeling in infrastructure and construction projects. ERT is a non-invasive method that provides accurate subsurface information for foundation design.",
    link: "#",
  },
  {
    title: "Advanced Seismic Survey Methods",
    tag: "Geophysics",
    meta: "June 15, 2025 · Engineering",
    img: "",
    content: "Exploring MASW and seismic refraction surveys for soil characterization in infrastructure development. These methods provide critical data for foundation design and site-specific earthquake hazard assessment.",
    link: "#",
  },
  {
    title: "GPR Detection Methods in Construction",
    tag: "Geophysics",
    meta: "June 20, 2025 · Engineering",
    img: "",
    content: "How Ground Penetrating Radar detects utilities, voids and reinforcement at complex construction sites. GPR is a fast and efficient method for subsurface utility engineering investigations.",
    link: "#",
  },
  {
    title: "Soil Compaction & Foundation Testing",
    tag: "Geotechnical",
    meta: "July 1, 2025 · Engineering",
    img: "",
    content: "Best practices for soil testing, compaction analysis and foundation feasibility studies for heavy structures. Proper geotechnical investigation is essential for safe and economical foundation design.",
    link: "#",
  },
  {
    title: "Modern Topographic Surveying Systems",
    tag: "Surveying",
    meta: "July 5, 2025 · Engineering",
    img: "",
    content: "Modern total station and GPS systems in high-precision topographic mapping for engineering projects. Drone-based photogrammetry has revolutionized large-scale survey operations.",
    link: "#",
  },
  {
    title: "Concrete Strength Non-Destructive Testing",
    tag: "Structural",
    meta: "July 10, 2025 · Engineering",
    img: "",
    content: "Non-destructive testing (NDT) methods for concrete durability evaluation including rebound hammer, UPV and carbonation depth. These methods help assess structural integrity without damage.",
    link: "#",
  },
];

// ── Jobs ──
const jobsData = [
  {
    title: "Civil Engineer",
    dept: "Engineering",
    loc: "Lucknow, India",
    type: "Full-Time",
    exp: "3-5 Years",
    desc: "Experienced Civil Engineer to manage onsite civil & structural infrastructure execution. Strong knowledge of RCC design, project planning and site supervision required.",
  },
  {
    title: "Project Manager",
    dept: "Management",
    loc: "Lucknow, India",
    type: "Full-Time",
    exp: "5+ Years",
    desc: "Oversee, coordinate, and execute large-scale multidisciplinary engineering projects across service domains. PMP certification preferred with strong stakeholder management skills.",
  },
  {
    title: "Geotechnical Engineer",
    dept: "Engineering",
    loc: "Lucknow, India",
    type: "Full-Time",
    exp: "2-4 Years",
    desc: "Advanced laboratory soil testing, foundation calculations, and reporting for geotechnical sites. Experience in SPT, CPT, plate load test and field investigation required.",
  },
  {
    title: "Geophysicist",
    dept: "Engineering",
    loc: "Lucknow, India",
    type: "Full-Time",
    exp: "2-5 Years",
    desc: "Conduct and interpret geophysical surveys including ERT, MASW, GPR and seismic refraction. Experience with RES2DINV, SeiSImager, and RADAN software preferred.",
  },
  {
    title: "Survey Engineer",
    dept: "Engineering",
    loc: "Lucknow, India",
    type: "Full-Time",
    exp: "1-3 Years",
    desc: "Conduct topographic and cadastral surveys using total station, GPS and drone technology. Proficiency in AutoCAD Civil 3D and relevant survey software required.",
  },
];

// ── Testimonials ──
const testimonialsData = [
  {
    text: "T.D.E.M.S delivered exceptional geophysical survey results for our highway project. Their team's expertise in ERT and MASW surveys helped us identify subsurface conditions accurately and on schedule.",
    name: "Rajesh Kumar",
    role: "Project Director, NHAI",
    img: "",
  },
  {
    text: "We have been working with TDEMS for over 5 years on multiple infrastructure projects. Their multidisciplinary approach and ISO-certified quality management system gives us complete confidence in their deliverables.",
    name: "Anil Sharma",
    role: "Chief Engineer, NTPC",
    img: "",
  },
  {
    text: "The geotechnical investigation conducted by TDEMS for our bridge foundation was thorough and professional. Their detailed reporting and timely delivery made our project planning seamless.",
    name: "Priya Verma",
    role: "Senior Engineer, IRCON",
    img: "",
  },
  {
    text: "TDEMS provided excellent GPR and ERT surveys for our utility detection project. Their team's technical expertise and use of advanced equipment ensured accurate and reliable results.",
    name: "Suresh Patel",
    role: "GM Infrastructure, L&T",
    img: "",
  },
];

// ── Clients (Esteemed) ──
const clientsData = [
  { name: "RAIL VIKAS NIGAM LTD", img: "", featured: true },
  { name: "IRCON INTERNATIONAL LTD", img: "", featured: true },
  { name: "RITES LTD", img: "", featured: true },
  { name: "NFR", img: "", featured: true },
  { name: "BORDER ROAD ORGANIZATION", img: "", featured: true },
  { name: "NHAI", img: "", featured: true },
  { name: "NHIDCL", img: "", featured: true },
  { name: "KOKUSAI KOGYO CO. LTD JAPAN", img: "", featured: true },
  { name: "TATA POWER", img: "", featured: false },
  { name: "NTPC LIMITED", img: "", featured: false },
  { name: "OIL INDIA LIMITED", img: "", featured: false },
  { name: "GAIL INDIA", img: "", featured: false },
  { name: "UDRP UTTARAKHAND", img: "", featured: false },
  { name: "ARIHANT DRILLING PVT LTD", img: "", featured: false },
  { name: "ONGC", img: "", featured: false },
  { name: "BPCL", img: "", featured: false },
];

// ── Settings ──
const settingsData = {
  experienceYears: "15+",
  projectsCompleted: "500+",
  esteemedClients: "50+",
  serviceDomains: "8+",
  contactPhone: "7007097850",
  contactEmail: "info@tdemsgroup.com",
  officeAddress: "Lucknow, Uttar Pradesh, India",
};

// ── Geophysics Methods ──
const geophysicsData = [
  {
    num: "01",
    title: "2D & 3D Resistivity Imaging (ERT)",
    desc: "Electrical Resistivity Tomography for subsurface profiling, void detection, and groundwater investigation.",
    fullDesc: "T.D.E.M.S deploys state-of-the-art multi-electrode resistivity systems to generate 2D and 3D images of the subsurface. ERT is a non-invasive technique where electrical current is injected into the ground and potential differences are measured at surface electrodes. The resulting apparent resistivity data is inverted using advanced software (RES2DINV / RES3DINV) to produce accurate subsurface cross-sections. This method is ideally suited for infrastructure investigations requiring detailed knowledge of lithology, void spaces, water-bearing zones, and contamination plumes.",
    applications: ["Foundation & site investigation", "Groundwater exploration", "Void & cavity detection", "Tunnel & dam site surveys", "Landfill boundary mapping", "Contamination plume tracing"],
    equipment: "SYSCAL Pro, ABEM Terrameter LS2, Multi-electrode cables (up to 96 electrodes)",
    tag: "Resistivity",
    img: "",
    order: 1,
  },
  {
    num: "02",
    title: "Seismic Refraction & MASW",
    desc: "Surface wave analysis and seismic refraction for soil layering, bedrock depth, and shear wave velocity profiling.",
    fullDesc: "TDEMS conducts high-resolution seismic surveys using both refraction and Multi-channel Analysis of Surface Waves (MASW) techniques. Seismic refraction determines P-wave velocity structure and bedrock depth, while MASW provides shear wave velocity (Vs30) profiles essential for site-specific earthquake hazard assessment. These methods are fundamental for foundation design, slope stability analysis, and liquefaction potential evaluation on infrastructure projects.",
    applications: ["Bedrock depth determination", "Soil stiffness profiling (Vs30)", "Earthquake site response analysis", "Slope stability assessment", "Dam foundation investigation", "Pipeline route characterisation"],
    equipment: "Seistronix RAS-24 / SmartSeis, 4.5 Hz & 10 Hz geophones, Sledgehammer & plate source",
    tag: "Seismic",
    img: "",
    order: 2,
  },
  {
    num: "03",
    title: "Ground Penetrating Radar (GPR)",
    desc: "Non-invasive subsurface scanning for utility mapping, rebar detection, void identification, and pavement assessment.",
    fullDesc: "Ground Penetrating Radar is a rapid, non-destructive geophysical technique that transmits high-frequency electromagnetic pulses into the ground and records reflections from subsurface interfaces. TDEMS uses multi-frequency antenna systems (250 MHz to 2.3 GHz) to tailor penetration depth and resolution to project requirements. GPR is the preferred tool for urban subsurface utility engineering, concrete inspection, and airfield pavement evaluation, delivering results in real time.",
    applications: ["Underground utility detection & mapping", "Rebar & post-tension cable location", "Concrete slab & bridge deck assessment", "Void & sinkhole detection", "Pavement layer thickness measurement", "Archaeological site investigation"],
    equipment: "GSSI SIR-4000, Mala Easy Locator Pro, 400 MHz & 900 MHz & 2.3 GHz antennas",
    tag: "Radar",
    img: "",
    order: 3,
  },
  {
    num: "04",
    title: "Borehole Geophysics",
    desc: "Downhole logging techniques for formation evaluation, fracture characterisation, and detailed subsurface profiling.",
    fullDesc: "Borehole geophysical logging provides continuous, high-resolution data on geological and engineering parameters within and between boreholes. TDEMS performs a suite of downhole measurements including natural gamma, resistivity, SP, sonic velocity, caliper, and optical/acoustic televiewer logging. These measurements complement surface geophysics and borehole drilling data, enabling accurate correlation of geological formations and identification of fractured zones, water strikes, and cavity levels.",
    applications: ["Geological formation correlation", "Fracture & fault zone identification", "Water level & permeability assessment", "Rock quality designation (RQD) evaluation", "Mining & mineral exploration", "Geothermal resource assessment"],
    equipment: "Mount Sopris Instruments Gamma-Gamma Density Logger, Acoustic Televiewer, Optical Televiewer, Resistivity & SP probes",
    tag: "Borehole",
    img: "",
    order: 4,
  },
  {
    num: "05",
    title: "Gravity & Magnetic Surveys",
    desc: "High-precision regional and detailed gravity & magnetic surveys for mineral exploration and structural geology mapping.",
    fullDesc: "TDEMS undertakes ground gravity and magnetic surveys for both regional structural mapping and detailed anomaly delineation. Gravity surveys measure variations in the Earth's gravitational field caused by density contrasts, making them ideal for mapping buried geological structures, ore bodies, and subsurface voids. Magnetic surveys detect variations in the Earth's magnetic field caused by differences in mineral magnetic susceptibility, and are widely used in mineral exploration and geological mapping programmes.",
    applications: ["Mineral & ore body exploration", "Structural & fault mapping", "Buried valley & paleochannel detection", "Basement depth estimation", "Salt dome & intrusive body detection", "Regional geological mapping"],
    equipment: "Scintrex CG-6 Autograv Gravimeter, Geometrics G-857 Proton Precession Magnetometer, Differential GPS for station control",
    tag: "Potential Field",
    img: "",
    order: 5,
  },
  {
    num: "06",
    title: "Induced Polarization (IP) Survey",
    desc: "IP surveys for mineral exploration, groundwater contamination studies, and ore body delineation.",
    fullDesc: "The Induced Polarization method measures the ability of subsurface materials to retain electrical charge after the primary current is switched off. TDEMS utilises both time-domain IP (TDIP) and frequency-domain IP techniques to map chargeable bodies associated with sulphide mineralisation, clay-rich contamination zones, and disseminated ore deposits. IP surveys are frequently combined with resistivity imaging to provide a complementary dataset that significantly reduces geological ambiguity in interpretation.",
    applications: ["Sulphide & disseminated ore detection", "Groundwater contamination mapping", "Clay & lithological boundary mapping", "Ore grade estimation studies", "Environmental monitoring programmes", "Exploration target delineation"],
    equipment: "SYSCAL Pro Switch 96 (IP mode), Gradient & dipole-dipole arrays, Non-polarisable Pb-PbCl2 electrodes",
    tag: "IP",
    img: "",
    order: 6,
  },
];

// ── Training Modules ──
const trainingData = [
  {
    title: "Module 1: Geotechnical Investigation",
    desc: "Learn about modern techniques in Geotechnical analysis and how to apply them to challenging infrastructure projects. Covers SPT, CPT, vane shear, plate load and field permeability tests.",
    img: "",
    order: 1,
  },
  {
    title: "Module 2: Geophysical Surveys",
    desc: "Explore the latest Geophysical tools and methodologies for subsurface investigations in various engineering fields. Hands-on with ERT, MASW and GPR equipment in real field conditions.",
    img: "",
    order: 2,
  },
  {
    title: "Module 3: Subsurface Utility Engineering",
    desc: "Master the use of software and field techniques for utility mapping and subsurface utility engineering investigations. Includes GPR operation, data interpretation and reporting.",
    img: "",
    order: 3,
  },
];

async function seed() {
  try {
    console.log("Connecting to MongoDB Atlas...");
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected successfully!\n");

    // Clear existing data
    console.log("Clearing all collections...");
    await Service.deleteMany({});
    await Project.deleteMany({});
    await Blog.deleteMany({});
    await Job.deleteMany({});
    await Testimonial.deleteMany({});
    await Client.deleteMany({});
    await Settings.deleteMany({});
    await GeophysicsMethod.deleteMany({});
    await TrainingModule.deleteMany({});
    console.log("All collections cleared!\n");

    // Seed all data
    console.log("Seeding Services...");
    await Service.insertMany(servicesData);
    console.log(`  ✓ ${servicesData.length} services seeded`);

    console.log("Seeding Projects...");
    await Project.insertMany(projectsData);
    console.log(`  ✓ ${projectsData.length} projects seeded`);

    console.log("Seeding Blogs...");
    await Blog.insertMany(blogsData);
    console.log(`  ✓ ${blogsData.length} blogs seeded`);

    console.log("Seeding Jobs...");
    await Job.insertMany(jobsData);
    console.log(`  ✓ ${jobsData.length} jobs seeded`);

    console.log("Seeding Testimonials...");
    await Testimonial.insertMany(testimonialsData);
    console.log(`  ✓ ${testimonialsData.length} testimonials seeded`);

    console.log("Seeding Clients (Esteemed)...");
    await Client.insertMany(clientsData);
    console.log(`  ✓ ${clientsData.length} clients seeded`);

    console.log("Seeding Settings...");
    await Settings.create(settingsData);
    console.log("  ✓ Settings seeded");

    console.log("Seeding Geophysics Methods...");
    await GeophysicsMethod.insertMany(geophysicsData);
    console.log(`  ✓ ${geophysicsData.length} geophysics methods seeded`);

    console.log("Seeding Training Modules...");
    await TrainingModule.insertMany(trainingData);
    console.log(`  ✓ ${trainingData.length} training modules seeded`);

    console.log("\n=== DATABASE SEEDING COMPLETE! ALL DATA LOADED ===");
    console.log("Collections seeded:");
    console.log("  - Services: " + servicesData.length);
    console.log("  - Projects: " + projectsData.length);
    console.log("  - Blogs: " + blogsData.length);
    console.log("  - Jobs: " + jobsData.length);
    console.log("  - Testimonials: " + testimonialsData.length);
    console.log("  - Clients: " + clientsData.length);
    console.log("  - Settings: 1");
    console.log("  - Geophysics Methods: " + geophysicsData.length);
    console.log("  - Training Modules: " + trainingData.length);
    process.exit(0);
  } catch (error) {
    console.error("Database seeding failed:", error);
    process.exit(1);
  }
}

seed();
