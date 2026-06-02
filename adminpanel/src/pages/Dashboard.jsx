import { useState, useEffect } from "react";

const API_BASE = "http://localhost:5000/api";

export default function Dashboard() {
  const [stats, setStats] = useState({
    services: 0,
    projects: 0,
    blogs: 0,
    jobs: 0,
    testimonials: 0,
    clients: 0,
    inquiries: 0
  });
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      try {
        const [servicesRes, projectsRes, blogsRes, jobsRes, testimonialsRes, clientsRes, inquiriesRes] = await Promise.all([
          fetch(`${API_BASE}/services`).then(res => res.json()),
          fetch(`${API_BASE}/projects`).then(res => res.json()),
          fetch(`${API_BASE}/blogs`).then(res => res.json()),
          fetch(`${API_BASE}/jobs`).then(res => res.json()),
          fetch(`${API_BASE}/testimonials`).then(res => res.json()),
          fetch(`${API_BASE}/clients`).then(res => res.json()),
          fetch(`${API_BASE}/inquiries`).then(res => res.json())
        ]);

        setStats({
          services: servicesRes.length || 0,
          projects: projectsRes.length || 0,
          blogs: blogsRes.length || 0,
          jobs: jobsRes.length || 0,
          testimonials: testimonialsRes.length || 0,
          clients: clientsRes.length || 0,
          inquiries: inquiriesRes.length || 0
        });

        // Show recent inquiries
        setInquiries(inquiriesRes.slice(0, 5));
      } catch (error) {
        console.error("Failed to load dashboard metrics:", error);
      } finally {
        setLoading(false);
      }
    }
    loadStats();
  }, []);

  if (loading) {
    return <div className="loading">Loading dashboard metrics...</div>;
  }

  return (
    <div>
      <div className="page-title-section">
        <h1 className="page-title">Dashboard <span>Overview</span></h1>
      </div>

      <div className="dashboard-grid">
        <div className="stat-card">
          <div className="stat-card-title">Services</div>
          <div className="stat-card-value">{stats.services}</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-title">Projects</div>
          <div className="stat-card-value">{stats.projects}</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-title">Blog Articles</div>
          <div className="stat-card-value">{stats.blogs}</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-title">Job Postings</div>
          <div className="stat-card-value">{stats.jobs}</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-title">Testimonials</div>
          <div className="stat-card-value">{stats.testimonials}</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-title">Client Logos</div>
          <div className="stat-card-value">{stats.clients}</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-title">Total Inquiries</div>
          <div className="stat-card-value">{stats.inquiries}</div>
        </div>
      </div>

      {/* Recent Contact Inquiries */}
      <div className="form-card" style={{ marginTop: "40px" }}>
        <h2 className="form-title">Recent Contact Inquiries</h2>
        {inquiries.length === 0 ? (
          <div className="empty-state">No inquiries received yet.</div>
        ) : (
          <div className="table-card">
            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Sender Name</th>
                    <th>Email Address</th>
                    <th>Phone</th>
                    <th>Message Snippet</th>
                    <th>Received At</th>
                  </tr>
                </thead>
                <tbody>
                  {inquiries.map((inq) => (
                    <tr key={inq._id}>
                      <td><strong>{inq.name}</strong></td>
                      <td>{inq.email}</td>
                      <td>{inq.phone}</td>
                      <td className="inquiry-message-preview">{inq.message}</td>
                      <td>{new Date(inq.createdAt).toLocaleDateString()}</td>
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
