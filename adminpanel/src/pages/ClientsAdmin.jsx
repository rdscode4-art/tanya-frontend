import { useState, useEffect } from "react";

const API_BASE = "http://localhost:5000/api";

export default function ClientsAdmin() {
  const [clients, setClients] = useState([]);
  const [formData, setFormData] = useState({ name: "", featured: "true" });
  const [imageFile, setImageFile] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadClients = async () => {
    try {
      const res = await fetch(`${API_BASE}/clients`);
      const data = await res.json();
      setClients(data);
    } catch (error) {
      console.error("Failed to load clients:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadClients();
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
    data.append("name", formData.name);
    data.append("featured", formData.featured);
    if (imageFile) {
      data.append("image", imageFile);
    }

    try {
      let res;
      if (editingId) {
        res = await fetch(`${API_BASE}/clients/${editingId}`, {
          method: "PUT",
          body: data
        });
      } else {
        res = await fetch(`${API_BASE}/clients`, {
          method: "POST",
          body: data
        });
      }

      if (res.ok) {
        setFormData({ name: "", featured: "true" });
        setImageFile(null);
        setEditingId(null);
        const fileInput = document.getElementById("client-image-file");
        if (fileInput) fileInput.value = "";
        loadClients();
      } else {
        const err = await res.json();
        alert("Operation failed: " + err.error);
      }
    } catch (error) {
      console.error("Error saving client:", error);
    }
  };

  const handleEdit = (client) => {
    setEditingId(client._id);
    setFormData({
      name: client.name,
      featured: client.featured ? "true" : "false"
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this client?")) return;
    try {
      const res = await fetch(`${API_BASE}/clients/${id}`, {
        method: "DELETE"
      });
      if (res.ok) {
        loadClients();
      }
    } catch (error) {
      console.error("Failed to delete client:", error);
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({ name: "", featured: "true" });
    setImageFile(null);
    const fileInput = document.getElementById("client-image-file");
    if (fileInput) fileInput.value = "";
  };

  if (loading) return <div className="loading">Loading clients data...</div>;

  return (
    <div>
      <div className="page-title-section">
        <h1 className="page-title">Manage <span>Clients</span></h1>
      </div>

      <div className="form-card">
        <h2 className="form-title">{editingId ? "Edit Client Partner" : "Add New Client Partner"}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Client Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className="form-control"
              placeholder="NHAI"
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Show Logo on Main Page?</label>
            <select
              name="featured"
              value={formData.featured}
              onChange={handleInputChange}
              className="form-control"
            >
              <option value="true">Yes, display in client banner</option>
              <option value="false">No, display internally</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Client Logo Image</label>
            <input
              type="file"
              id="client-image-file"
              onChange={handleFileChange}
              accept="image/*"
              className="form-control"
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-primary">
              {editingId ? "Update Partner" : "Add Partner"}
            </button>
            {editingId && (
              <button type="button" onClick={handleCancel} className="btn-secondary">
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="form-card">
        <h2 className="form-title">Active Partners</h2>
        {clients.length === 0 ? (
          <div className="empty-state">No clients registered in the database.</div>
        ) : (
          <div className="table-card">
            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Logo</th>
                    <th>Partner Name</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {clients.map((c) => (
                    <tr key={c._id}>
                      <td>
                        {c.img ? (
                          <img src={`http://localhost:5000${c.img}`} alt={c.name} />
                        ) : (
                          <span style={{ color: "#8e9ab2", fontSize: "12px" }}>No Logo</span>
                        )}
                      </td>
                      <td><strong>{c.name}</strong></td>
                      <td>{c.featured ? "🌟 Banner Display" : "Internal"}</td>
                      <td>
                        <div className="actions-cell">
                          <button onClick={() => handleEdit(c)} className="btn-edit">
                            Edit
                          </button>
                          <button onClick={() => handleDelete(c._id)} className="btn-danger">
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
    </div>
  );
}
