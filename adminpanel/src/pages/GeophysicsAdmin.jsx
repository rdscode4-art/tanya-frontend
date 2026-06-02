import { useState, useEffect } from "react";

const API_BASE = "http://localhost:5000/api";

export default function GeophysicsAdmin() {
  const [methods, setMethods] = useState([]);
  const [formData, setFormData] = useState({
    num: "", title: "", desc: "", fullDesc: "",
    applications: "", equipment: "", tag: "", order: ""
  });
  const [imageFile, setImageFile] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadMethods = async () => {
    try {
      const res = await fetch(`${API_BASE}/geophysics`);
      const data = await res.json();
      setMethods(data);
    } catch (err) {
      console.error("Failed to load geophysics methods:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadMethods(); }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => setImageFile(e.target.files[0]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const data = new FormData();
    data.append("num", formData.num);
    data.append("title", formData.title);
    data.append("desc", formData.desc);
    data.append("fullDesc", formData.fullDesc);
    // Convert comma-separated applications string to array
    const appsArray = formData.applications.split(",").map((a) => a.trim()).filter(Boolean);
    appsArray.forEach((app) => data.append("applications[]", app));
    data.append("equipment", formData.equipment);
    data.append("tag", formData.tag);
    data.append("order", formData.order || "0");
    if (imageFile) data.append("image", imageFile);

    try {
      const url = editingId
        ? `${API_BASE}/geophysics/${editingId}`
        : `${API_BASE}/geophysics`;
      const method = editingId ? "PUT" : "POST";
      const res = await fetch(url, { method, body: data });
      if (res.ok) {
        resetForm();
        loadMethods();
      } else {
        const err = await res.json();
        alert("Error: " + err.error);
      }
    } catch (err) {
      console.error("Save error:", err);
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (m) => {
    setEditingId(m._id);
    setFormData({
      num: m.num || "",
      title: m.title || "",
      desc: m.desc || "",
      fullDesc: m.fullDesc || "",
      applications: Array.isArray(m.applications) ? m.applications.join(", ") : "",
      equipment: m.equipment || "",
      tag: m.tag || "",
      order: m.order !== undefined ? String(m.order) : "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this geophysics method?")) return;
    try {
      await fetch(`${API_BASE}/geophysics/${id}`, { method: "DELETE" });
      loadMethods();
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({ num: "", title: "", desc: "", fullDesc: "", applications: "", equipment: "", tag: "", order: "" });
    setImageFile(null);
    const fi = document.getElementById("geo-image-file");
    if (fi) fi.value = "";
  };

  if (loading) return <div className="loading">Loading geophysics methods...</div>;

  return (
    <div>
      <div className="page-title-section">
        <h1 className="page-title">Manage <span>Engineering Geophysics</span></h1>
        <p style={{ color: "#8e9ab2", fontSize: "14px", marginTop: "6px" }}>
          Add, edit or remove geophysical investigation methods shown on the Engineering Geophysics page.
        </p>
      </div>

      {/* Form */}
      <div className="form-card">
        <h2 className="form-title">{editingId ? "✏️ Edit Method" : "➕ Add New Method"}</h2>
        <form onSubmit={handleSubmit} encType="multipart/form-data">

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div className="form-group">
              <label className="form-label">Method Number (e.g., 01)</label>
              <input
                type="text" name="num" value={formData.num}
                onChange={handleInputChange} className="form-control"
                placeholder="01" required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Category Tag</label>
              <input
                type="text" name="tag" value={formData.tag}
                onChange={handleInputChange} className="form-control"
                placeholder="e.g. Resistivity, Seismic, Radar..."
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Method Title</label>
            <input
              type="text" name="title" value={formData.title}
              onChange={handleInputChange} className="form-control"
              placeholder="e.g. 2D & 3D Resistivity Imaging (ERT)" required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Short Description (shown on card)</label>
            <textarea
              name="desc" value={formData.desc}
              onChange={handleInputChange} className="form-control"
              placeholder="Brief 1-2 sentence description visible on the method card..." required
              rows={3}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Full Detailed Description</label>
            <textarea
              name="fullDesc" value={formData.fullDesc}
              onChange={handleInputChange} className="form-control"
              placeholder="Detailed paragraph about this geophysical technique, instruments used, how it works, and TDEMS capabilities..."
              rows={5}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Applications (comma-separated)</label>
            <textarea
              name="applications" value={formData.applications}
              onChange={handleInputChange} className="form-control"
              placeholder="Foundation & site investigation, Groundwater exploration, Void detection, Tunnel alignment surveys..."
              rows={3}
            />
            <small style={{ color: "#8e9ab2", fontSize: "12px" }}>
              Separate each application with a comma. These appear as chips on hover.
            </small>
          </div>

          <div className="form-group">
            <label className="form-label">Equipment / Instruments Used</label>
            <input
              type="text" name="equipment" value={formData.equipment}
              onChange={handleInputChange} className="form-control"
              placeholder="e.g. SYSCAL Pro, ABEM Terrameter LS2, Multi-electrode cables"
            />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div className="form-group">
              <label className="form-label">Display Order</label>
              <input
                type="number" name="order" value={formData.order}
                onChange={handleInputChange} className="form-control"
                placeholder="1" min="0"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Method Image (Optional)</label>
              <input
                type="file" id="geo-image-file"
                onChange={handleFileChange} accept="image/*"
                className="form-control"
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-primary" disabled={saving}>
              {saving ? "Saving..." : (editingId ? "Update Method" : "Add Method")}
            </button>
            {editingId && (
              <button type="button" onClick={resetForm} className="btn-secondary">
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Methods Table */}
      <div className="form-card">
        <h2 className="form-title">Geophysics Methods ({methods.length})</h2>
        {methods.length === 0 ? (
          <div className="empty-state">No geophysics methods found. Add one above.</div>
        ) : (
          <div className="table-card">
            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Tag</th>
                    <th>Method Title</th>
                    <th>Short Description</th>
                    <th>Equipment</th>
                    <th>Applications</th>
                    <th>Image</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {methods.map((m) => (
                    <tr key={m._id}>
                      <td><strong>{m.num}</strong></td>
                      <td>
                        <span style={{
                          background: "#fff3ec", color: "#e85d04", fontSize: "11px",
                          fontWeight: "700", padding: "3px 10px", borderRadius: "20px",
                          border: "1px solid #ffd0b0"
                        }}>
                          {m.tag || "—"}
                        </span>
                      </td>
                      <td><strong>{m.title}</strong></td>
                      <td style={{ maxWidth: "220px", fontSize: "12px", color: "#555" }}>
                        {m.desc}
                      </td>
                      <td style={{ maxWidth: "160px", fontSize: "11px", color: "#888" }}>
                        {m.equipment || "—"}
                      </td>
                      <td style={{ maxWidth: "160px" }}>
                        {Array.isArray(m.applications) && m.applications.length > 0 ? (
                          <div style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
                            {m.applications.slice(0, 3).map((app, i) => (
                              <span key={i} style={{
                                background: "#f0f4ff", color: "#3a5bd9", fontSize: "10px",
                                padding: "2px 8px", borderRadius: "20px", border: "1px solid #c7d4ff"
                              }}>{app}</span>
                            ))}
                            {m.applications.length > 3 && (
                              <span style={{ fontSize: "10px", color: "#8e9ab2" }}>
                                +{m.applications.length - 3} more
                              </span>
                            )}
                          </div>
                        ) : "—"}
                      </td>
                      <td>
                        {m.img ? (
                          <img src={`http://localhost:5000${m.img}`} alt={m.title}
                            style={{ width: "50px", height: "40px", objectFit: "cover", borderRadius: "6px" }} />
                        ) : (
                          <span style={{ color: "#8e9ab2", fontSize: "11px" }}>No Image</span>
                        )}
                      </td>
                      <td>
                        <div className="actions-cell">
                          <button onClick={() => handleEdit(m)} className="btn-edit">Edit</button>
                          <button onClick={() => handleDelete(m._id)} className="btn-danger">Delete</button>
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
    </div>
  );
}
