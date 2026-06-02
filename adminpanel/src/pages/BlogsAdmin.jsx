import { useState, useEffect } from "react";

const API_BASE = "http://localhost:5000/api";

export default function BlogsAdmin() {
  const [blogs, setBlogs] = useState([]);
  const [formData, setFormData] = useState({ title: "", tag: "", meta: "", content: "", link: "#" });
  const [imageFile, setImageFile] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadBlogs = async () => {
    try {
      const res = await fetch(`${API_BASE}/blogs`);
      const data = await res.json();
      setBlogs(data);
    } catch (error) {
      console.error("Failed to load blogs:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBlogs();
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
    data.append("tag", formData.tag);
    data.append("meta", formData.meta);
    data.append("content", formData.content);
    data.append("link", formData.link);
    if (imageFile) {
      data.append("image", imageFile);
    }

    try {
      let res;
      if (editingId) {
        res = await fetch(`${API_BASE}/blogs/${editingId}`, {
          method: "PUT",
          body: data
        });
      } else {
        res = await fetch(`${API_BASE}/blogs`, {
          method: "POST",
          body: data
        });
      }

      if (res.ok) {
        setFormData({ title: "", tag: "", meta: "", content: "", link: "#" });
        setImageFile(null);
        setEditingId(null);
        const fileInput = document.getElementById("blog-image-file");
        if (fileInput) fileInput.value = "";
        loadBlogs();
      } else {
        const err = await res.json();
        alert("Operation failed: " + err.error);
      }
    } catch (error) {
      console.error("Error saving blog:", error);
    }
  };

  const handleEdit = (blog) => {
    setEditingId(blog._id);
    setFormData({
      title: blog.title,
      tag: blog.tag,
      meta: blog.meta,
      content: blog.content,
      link: blog.link || "#"
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this blog?")) return;
    try {
      const res = await fetch(`${API_BASE}/blogs/${id}`, {
        method: "DELETE"
      });
      if (res.ok) {
        loadBlogs();
      }
    } catch (error) {
      console.error("Failed to delete blog:", error);
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({ title: "", tag: "", meta: "", content: "", link: "#" });
    setImageFile(null);
    const fileInput = document.getElementById("blog-image-file");
    if (fileInput) fileInput.value = "";
  };

  if (loading) return <div className="loading">Loading blogs data...</div>;

  return (
    <div>
      <div className="page-title-section">
        <h1 className="page-title">Manage <span>Blog</span></h1>
      </div>

      <div className="form-card">
        <h2 className="form-title">{editingId ? "Edit Blog Post" : "Create New Blog Post"}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Blog Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              className="form-control"
              placeholder="3D Resistivity Imaging Guide"
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Tag / Category (e.g., Geophysics, Engineering)</label>
            <input
              type="text"
              name="tag"
              value={formData.tag}
              onChange={handleInputChange}
              className="form-control"
              placeholder="Geophysics"
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Metadata (e.g., June 10, 2025 · Engineering)</label>
            <input
              type="text"
              name="meta"
              value={formData.meta}
              onChange={handleInputChange}
              className="form-control"
              placeholder="June 10, 2025 · Engineering"
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">External Read More Link (Optional, defaults to '#')</label>
            <input
              type="text"
              name="link"
              value={formData.link}
              onChange={handleInputChange}
              className="form-control"
              placeholder="#"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Blog Content Summary</label>
            <textarea
              name="content"
              value={formData.content}
              onChange={handleInputChange}
              className="form-control"
              placeholder="Provide the summary of the blog post..."
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Blog Header Image</label>
            <input
              type="file"
              id="blog-image-file"
              onChange={handleFileChange}
              accept="image/*"
              className="form-control"
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-primary">
              {editingId ? "Update Blog" : "Publish Blog"}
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
        <h2 className="form-title">Published Blog Posts</h2>
        {blogs.length === 0 ? (
          <div className="empty-state">No blog posts registered in the database.</div>
        ) : (
          <div className="table-card">
            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Image</th>
                    <th>Blog Title</th>
                    <th>Tag</th>
                    <th>Meta Info</th>
                    <th>Content Snippet</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {blogs.map((b) => (
                    <tr key={b._id}>
                      <td>
                        {b.img ? (
                          <img src={`http://localhost:5000${b.img}`} alt={b.title} />
                        ) : (
                          <span style={{ color: "#8e9ab2", fontSize: "12px" }}>No Image</span>
                        )}
                      </td>
                      <td><strong>{b.title}</strong></td>
                      <td>{b.tag}</td>
                      <td>{b.meta}</td>
                      <td className="inquiry-message-preview">{b.content}</td>
                      <td>
                        <div className="actions-cell">
                          <button onClick={() => handleEdit(b)} className="btn-edit">
                            Edit
                          </button>
                          <button onClick={() => handleDelete(b._id)} className="btn-danger">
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
