import { useState, useEffect } from "react";

const API_BASE = "http://localhost:5000/api";

export default function TestimonialsAdmin() {
  const [testimonials, setTestimonials] = useState([]);
  const [formData, setFormData] = useState({ name: "", role: "", text: "" });
  const [imageFile, setImageFile] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadTestimonials = async () => {
    try {
      const res = await fetch(`${API_BASE}/testimonials`);
      const data = await res.json();
      setTestimonials(data);
    } catch (error) {
      console.error("Failed to load testimonials:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTestimonials();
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
    data.append("role", formData.role);
    data.append("text", formData.text);
    if (imageFile) {
      data.append("image", imageFile);
    }

    try {
      let res;
      if (editingId) {
        res = await fetch(`${API_BASE}/testimonials/${editingId}`, {
          method: "PUT",
          body: data
        });
      } else {
        res = await fetch(`${API_BASE}/testimonials`, {
          method: "POST",
          body: data
        });
      }

      if (res.ok) {
        setFormData({ name: "", role: "", text: "" });
        setImageFile(null);
        setEditingId(null);
        const fileInput = document.getElementById("testimonial-image-file");
        if (fileInput) fileInput.value = "";
        loadTestimonials();
      } else {
        const err = await res.json();
        alert("Operation failed: " + err.error);
      }
    } catch (error) {
      console.error("Error saving testimonial:", error);
    }
  };

  const handleEdit = (t) => {
    setEditingId(t._id);
    setFormData({
      name: t.name,
      role: t.role,
      text: t.text
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this testimonial?")) return;
    try {
      const res = await fetch(`${API_BASE}/testimonials/${id}`, {
        method: "DELETE"
      });
      if (res.ok) {
        loadTestimonials();
      }
    } catch (error) {
      console.error("Failed to delete testimonial:", error);
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({ name: "", role: "", text: "" });
    setImageFile(null);
    const fileInput = document.getElementById("testimonial-image-file");
    if (fileInput) fileInput.value = "";
  };

  if (loading) return <div className="loading">Loading testimonials data...</div>;

  return (
    <div>
      <div className="page-title-section">
        <h1 className="page-title">Manage <span>Testimonials</span></h1>
      </div>

      <div className="form-card">
        <h2 className="form-title">{editingId ? "Edit Testimonial" : "Add New Testimonial"}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Client Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className="form-control"
              placeholder="Rajesh Kumar"
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Client Role & Affiliation</label>
            <input
              type="text"
              name="role"
              value={formData.role}
              onChange={handleInputChange}
              className="form-control"
              placeholder="Project Director, NHAI"
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Testimonial Review Message</label>
            <textarea
              name="text"
              value={formData.text}
              onChange={handleInputChange}
              className="form-control"
              placeholder="Provide the client's detailed feedback on engineering projects..."
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Client Portrait Image (Optional)</label>
            <input
              type="file"
              id="testimonial-image-file"
              onChange={handleFileChange}
              accept="image/*"
              className="form-control"
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-primary">
              {editingId ? "Update Review" : "Publish Review"}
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
        <h2 className="form-title">Client Feedback</h2>
        {testimonials.length === 0 ? (
          <div className="empty-state">No testimonials registered in the database.</div>
        ) : (
          <div className="table-card">
            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Photo</th>
                    <th>Client Name</th>
                    <th>Role & Company</th>
                    <th>Feedback Review</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {testimonials.map((t) => (
                    <tr key={t._id}>
                      <td>
                        {t.img ? (
                          <img src={`http://localhost:5000${t.img}`} alt={t.name} />
                        ) : (
                          <div className="avatar-placeholder" style={{
                            width: "44px", height: "44px", borderRadius: "50%",
                            background: "linear-gradient(135deg, #e85d04, #ff9a5c)",
                            color: "#fff", display: "flex", alignItems: "center",
                            justifyContent: "center", fontWeight: "900"
                          }}>{t.name[0]}</div>
                        )}
                      </td>
                      <td><strong>{t.name}</strong></td>
                      <td>{t.role}</td>
                      <td>{t.text}</td>
                      <td>
                        <div className="actions-cell">
                          <button onClick={() => handleEdit(t)} className="btn-edit">
                            Edit
                          </button>
                          <button onClick={() => handleDelete(t._id)} className="btn-danger">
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
