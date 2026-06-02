import { useState, useEffect } from "react";

const API_BASE = "http://localhost:5000/api";

export default function CareersAdmin() {
  const [jobs, setJobs] = useState([]);
  const [formData, setFormData] = useState({ title: "", dept: "Engineering", loc: "Lucknow, India", type: "Full-Time", exp: "2+ Years", desc: "" });
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadJobs = async () => {
    try {
      const res = await fetch(`${API_BASE}/jobs`);
      const data = await res.json();
      setJobs(data);
    } catch (error) {
      console.error("Failed to load jobs:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadJobs();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let res;
      if (editingId) {
        res = await fetch(`${API_BASE}/jobs/${editingId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData)
        });
      } else {
        res = await fetch(`${API_BASE}/jobs`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData)
        });
      }

      if (res.ok) {
        setFormData({ title: "", dept: "Engineering", loc: "Lucknow, India", type: "Full-Time", exp: "2+ Years", desc: "" });
        setEditingId(null);
        loadJobs();
      } else {
        const err = await res.json();
        alert("Operation failed: " + err.error);
      }
    } catch (error) {
      console.error("Error saving job posting:", error);
    }
  };

  const handleEdit = (job) => {
    setEditingId(job._id);
    setFormData({
      title: job.title,
      dept: job.dept || "Engineering",
      loc: job.loc || "Lucknow, India",
      type: job.type || "Full-Time",
      exp: job.exp || "2+ Years",
      desc: job.desc
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this job posting?")) return;
    try {
      const res = await fetch(`${API_BASE}/jobs/${id}`, {
        method: "DELETE"
      });
      if (res.ok) {
        loadJobs();
      }
    } catch (error) {
      console.error("Failed to delete job:", error);
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({ title: "", dept: "Engineering", loc: "Lucknow, India", type: "Full-Time", exp: "2+ Years", desc: "" });
  };

  if (loading) return <div className="loading">Loading job data...</div>;

  return (
    <div>
      <div className="page-title-section">
        <h1 className="page-title">Manage <span>Careers</span></h1>
      </div>

      <div className="form-card">
        <h2 className="form-title">{editingId ? "Edit Job Posting" : "Add New Job Posting"}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Job Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              className="form-control"
              placeholder="Civil Engineer"
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Department</label>
            <input
              type="text"
              name="dept"
              value={formData.dept}
              onChange={handleInputChange}
              className="form-control"
              placeholder="Engineering"
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Location</label>
            <input
              type="text"
              name="loc"
              value={formData.loc}
              onChange={handleInputChange}
              className="form-control"
              placeholder="Lucknow, India"
              required
            />
          </div>
          <div className="form-group" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
            <div>
              <label className="form-label">Job Type</label>
              <input
                type="text"
                name="type"
                value={formData.type}
                onChange={handleInputChange}
                className="form-control"
                placeholder="Full-Time"
                required
              />
            </div>
            <div>
              <label className="form-label">Experience Required</label>
              <input
                type="text"
                name="exp"
                value={formData.exp}
                onChange={handleInputChange}
                className="form-control"
                placeholder="3-5 Years"
                required
              />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Job Description / Requirements</label>
            <textarea
              name="desc"
              value={formData.desc}
              onChange={handleInputChange}
              className="form-control"
              placeholder="Provide job details, core responsibilities, and qualifications..."
              required
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-primary">
              {editingId ? "Update Job Posting" : "Publish Job Posting"}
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
        <h2 className="form-title">Active Job Openings</h2>
        {jobs.length === 0 ? (
          <div className="empty-state">No job openings registered in the database.</div>
        ) : (
          <div className="table-card">
            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Job Title</th>
                    <th>Department</th>
                    <th>Location</th>
                    <th>Type</th>
                    <th>Experience</th>
                    <th>Description</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {jobs.map((job) => (
                    <tr key={job._id}>
                      <td><strong>{job.title}</strong></td>
                      <td>{job.dept}</td>
                      <td>{job.loc}</td>
                      <td>{job.type}</td>
                      <td>{job.exp}</td>
                      <td>{job.desc}</td>
                      <td>
                        <div className="actions-cell">
                          <button onClick={() => handleEdit(job)} className="btn-edit">
                            Edit
                          </button>
                          <button onClick={() => handleDelete(job._id)} className="btn-danger">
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
