import { useState, useEffect } from "react";

const API_BASE = "http://localhost:5000/api";

export default function ProjectsAdmin() {
  const [projects, setProjects] = useState([]);
  const [formData, setFormData] = useState({ title: "", cat: "", featured: "false" });
  const [imageFile, setImageFile] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadProjects = async () => {
    try {
      const res = await fetch(`${API_BASE}/projects`);
      const data = await res.json();
      setProjects(data);
    } catch (error) {
      console.error("Failed to load projects:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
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
    data.append("title", formData.title);
    data.append("cat", formData.cat);
    data.append("featured", formData.featured);
    if (imageFile) {
      data.append("image", imageFile);
    }

    try {
      let res;
      if (editingId) {
        res = await fetch(`${API_BASE}/projects/${editingId}`, {
          method: "PUT",
          body: data
        });
      } else {
        res = await fetch(`${API_BASE}/projects`, {
          method: "POST",
          body: data
        });
      }

      if (res.ok) {
        setFormData({ title: "", cat: "", featured: "false" });
        setImageFile(null);
        setEditingId(null);
        const fileInput = document.getElementById("project-image-file");
        if (fileInput) fileInput.value = "";
        loadProjects();
      } else {
        const err = await res.json();
        alert("Operation failed: " + err.error);
      }
    } catch (error) {
      console.error("Error saving project:", error);
    }
  };

  const handleEdit = (project) => {
    setEditingId(project._id);
    setFormData({
      title: project.title,
      cat: project.cat,
      featured: project.featured ? "true" : "false"
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this project?")) return;
    try {
      const res = await fetch(`${API_BASE}/projects/${id}`, {
        method: "DELETE"
      });
      if (res.ok) {
        loadProjects();
      }
    } catch (error) {
      console.error("Failed to delete project:", error);
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({ title: "", cat: "", featured: "false" });
    setImageFile(null);
    const fileInput = document.getElementById("project-image-file");
    if (fileInput) fileInput.value = "";
  };

  if (loading) return <div className="loading">Loading projects data...</div>;

  return (
    <div>
      <div className="page-title-section">
        <h1 className="page-title">Manage <span>Projects</span></h1>
      </div>

      <div className="form-card">
        <h2 className="form-title">{editingId ? "Edit Project" : "Add New Project"}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Project Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              className="form-control"
              placeholder="3D Resistivity Imaging Survey"
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Project Category</label>
            <input
              type="text"
              name="cat"
              value={formData.cat}
              onChange={handleInputChange}
              className="form-control"
              placeholder="Geophysics"
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Is Featured Project?</label>
            <select
              name="featured"
              value={formData.featured}
              onChange={handleInputChange}
              className="form-control"
            >
              <option value="true">Yes, show on home featured</option>
              <option value="false">No, regular project</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Project Image</label>
            <input
              type="file"
              id="project-image-file"
              onChange={handleFileChange}
              accept="image/*"
              className="form-control"
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-primary">
              {editingId ? "Update Project" : "Add Project"}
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
        <h2 className="form-title">Active Projects</h2>
        {projects.length === 0 ? (
          <div className="empty-state">No projects registered in the database.</div>
        ) : (
          <div className="table-card">
            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Image</th>
                    <th>Project Title</th>
                    <th>Category</th>
                    <th>Featured</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {projects.map((p) => (
                    <tr key={p._id}>
                      <td>
                        {p.img ? (
                          <img src={`http://localhost:5000${p.img}`} alt={p.title} />
                        ) : (
                          <span style={{ color: "#8e9ab2", fontSize: "12px" }}>No Image</span>
                        )}
                      </td>
                      <td><strong>{p.title}</strong></td>
                      <td>{p.cat}</td>
                      <td>{p.featured ? "🌟 Featured" : "Regular"}</td>
                      <td>
                        <div className="actions-cell">
                          <button onClick={() => handleEdit(p)} className="btn-edit">
                            Edit
                          </button>
                          <button onClick={() => handleDelete(p._id)} className="btn-danger">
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
