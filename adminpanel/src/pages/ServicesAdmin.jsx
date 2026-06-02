import { useState, useEffect } from "react";
import GeophysicsAdmin from "./GeophysicsAdmin";

const API_BASE = "http://localhost:5000/api";

export default function ServicesAdmin() {
  const [activeTab, setActiveTab] = useState("general");
  const [services, setServices] = useState([]);
  const [formData, setFormData] = useState({ num: "", title: "", desc: "" });
  const [imageFile, setImageFile] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load services
  const loadServices = async () => {
    try {
      const res = await fetch(`${API_BASE}/services`);
      const data = await res.json();
      setServices(data);
    } catch (error) {
      console.error("Failed to load services:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadServices();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    setImageFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("num", formData.num);
    data.append("title", formData.title);
    data.append("desc", formData.desc);
    if (imageFile) {
      data.append("image", imageFile);
    }

    try {
      let res;
      if (editingId) {
        res = await fetch(`${API_BASE}/services/${editingId}`, {
          method: "PUT",
          body: data
        });
      } else {
        res = await fetch(`${API_BASE}/services`, {
          method: "POST",
          body: data
        });
      }

      if (res.ok) {
        setFormData({ num: "", title: "", desc: "" });
        setImageFile(null);
        setEditingId(null);
        // Reset file input
        const fileInput = document.getElementById("service-image-file");
        if (fileInput) fileInput.value = "";
        loadServices();
      } else {
        const err = await res.json();
        alert("Operation failed: " + err.error);
      }
    } catch (error) {
      console.error("Error saving service:", error);
    }
  };

  const handleEdit = (service) => {
    setEditingId(service._id);
    setFormData({
      num: service.num,
      title: service.title,
      desc: service.desc
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this service?")) return;
    try {
      const res = await fetch(`${API_BASE}/services/${id}`, {
        method: "DELETE"
      });
      if (res.ok) {
        loadServices();
      }
    } catch (error) {
      console.error("Failed to delete service:", error);
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({ num: "", title: "", desc: "" });
    setImageFile(null);
    const fileInput = document.getElementById("service-image-file");
    if (fileInput) fileInput.value = "";
  };

  if (loading) return <div className="loading">Loading services data...</div>;

  return (
    <div>
      <div className="page-title-section">
        <h1 className="page-title">Manage <span>Services</span></h1>
        <p style={{ color: "#8e9ab2", fontSize: "14px", marginTop: "6px" }}>
          Toggle between managing high-level service domains and individual engineering geophysics methods.
        </p>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: "12px", marginBottom: "28px" }}>
        <button
          onClick={() => setActiveTab("general")}
          style={{
            padding: "10px 20px",
            borderRadius: "8px",
            border: "1px solid " + (activeTab === "general" ? "#3a5bd9" : "#e4e8f0"),
            background: activeTab === "general" ? "#3a5bd9" : "#ffffff",
            color: activeTab === "general" ? "#ffffff" : "#4a5568",
            fontWeight: "600",
            cursor: "pointer",
            transition: "all 0.3s ease",
            boxShadow: activeTab === "general" ? "0 4px 12px rgba(58,91,217,0.2)" : "none"
          }}
        >
          🛠️ Main Service Cards
        </button>
        <button
          onClick={() => setActiveTab("geophysics")}
          style={{
            padding: "10px 20px",
            borderRadius: "8px",
            border: "1px solid " + (activeTab === "geophysics" ? "#3a5bd9" : "#e4e8f0"),
            background: activeTab === "geophysics" ? "#3a5bd9" : "#ffffff",
            color: activeTab === "geophysics" ? "#ffffff" : "#4a5568",
            fontWeight: "600",
            cursor: "pointer",
            transition: "all 0.3s ease",
            boxShadow: activeTab === "geophysics" ? "0 4px 12px rgba(58,91,217,0.2)" : "none"
          }}
        >
          🌐 Engineering Geophysics Methods
        </button>
      </div>

      {activeTab === "geophysics" ? (
        <GeophysicsAdmin />
      ) : (
        <>
          {/* CRUD Form */}
          <div className="form-card">
            <h2 className="form-title">{editingId ? "Edit Service" : "Add New Service"}</h2>
            <form onSubmit={handleSubmit} encType="multipart/form-data">
              <div className="form-group">
                <label className="form-label">Service Number (e.g., 01, 02)</label>
                <input
                  type="text"
                  name="num"
                  value={formData.num}
                  onChange={handleInputChange}
                  className="form-control"
                  placeholder="01"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Service Title</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  className="form-control"
                  placeholder="Engineering Geophysics"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Service Description</label>
                <textarea
                  name="desc"
                  value={formData.desc}
                  onChange={handleInputChange}
                  className="form-control"
                  placeholder="Provide a detailed description of this engineering service..."
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Service Image (Optional)</label>
                <input
                  type="file"
                  id="service-image-file"
                  onChange={handleFileChange}
                  accept="image/*"
                  className="form-control"
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="btn-primary">
                  {editingId ? "Update Service" : "Add Service"}
                </button>
                {editingId && (
                  <button type="button" onClick={handleCancel} className="btn-secondary">
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Services Table List */}
          <div className="form-card">
            <h2 className="form-title">Active Services</h2>
            {services.length === 0 ? (
              <div className="empty-state">No services registered in the database.</div>
            ) : (
              <div className="table-card">
                <div className="table-responsive">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Num</th>
                        <th>Image</th>
                        <th>Service Title</th>
                        <th>Description</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {services.map((s) => (
                        <tr key={s._id}>
                          <td><strong>{s.num}</strong></td>
                          <td>
                            {s.img ? (
                              <img src={`http://localhost:5000${s.img}`} alt={s.title} />
                            ) : (
                              <span style={{ color: "#8e9ab2", fontSize: "12px" }}>No Image</span>
                            )}
                          </td>
                          <td><strong>{s.title}</strong></td>
                          <td>{s.desc}</td>
                          <td>
                            <div className="actions-cell">
                              <button onClick={() => handleEdit(s)} className="btn-edit">
                                Edit
                              </button>
                              <button onClick={() => handleDelete(s._id)} className="btn-danger">
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
