import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import ServicesAdmin from "./pages/ServicesAdmin";
import ProjectsAdmin from "./pages/ProjectsAdmin";
import BlogsAdmin from "./pages/BlogsAdmin";
import CareersAdmin from "./pages/CareersAdmin";
import ClientsAdmin from "./pages/ClientsAdmin";
import TestimonialsAdmin from "./pages/TestimonialsAdmin";
import InquiriesAdmin from "./pages/InquiriesAdmin";
import SettingsAdmin from "./pages/SettingsAdmin";
import GeophysicsAdmin from "./pages/GeophysicsAdmin";

function App() {
  return (
    <BrowserRouter>
      <div className="admin-layout">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/services" element={<ServicesAdmin />} />
            <Route path="/projects" element={<ProjectsAdmin />} />
            <Route path="/blogs" element={<BlogsAdmin />} />
            <Route path="/careers" element={<CareersAdmin />} />
            <Route path="/clients" element={<ClientsAdmin />} />
            <Route path="/testimonials" element={<TestimonialsAdmin />} />
            <Route path="/inquiries" element={<InquiriesAdmin />} />
            <Route path="/settings" element={<SettingsAdmin />} />
            <Route path="/geophysics" element={<GeophysicsAdmin />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
