import { useState, useEffect } from "react";

const API_BASE = "http://localhost:5000/api";

export default function InquiriesAdmin() {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadInquiries = async () => {
    try {
      const res = await fetch(`${API_BASE}/inquiries`);
      const data = await res.json();
      setInquiries(data);
    } catch (error) {
      console.error("Failed to load inquiries:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInquiries();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this inquiry?")) return;
    try {
      const res = await fetch(`${API_BASE}/inquiries/${id}`, {
        method: "DELETE"
      });
      if (res.ok) {
        loadInquiries();
      }
    } catch (error) {
      console.error("Failed to delete inquiry:", error);
    }
  };

  if (loading) return <div className="loading">Loading inquiries data...</div>;

  return (
    <div>
      <div className="page-title-section">
        <h1 className="page-title">Contact <span>Inquiries Inbox</span></h1>
      </div>

      <div className="form-card">
        <h2 className="form-title">Inquiries Submitted via Website</h2>
        {inquiries.length === 0 ? (
          <div className="empty-state">No inquiries received yet.</div>
        ) : (
          <div className="table-card">
            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Sender Info</th>
                    <th>Subject</th>
                    <th>Message Details</th>
                    <th>Received At</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {inquiries.map((inq) => (
                    <tr key={inq._id}>
                      <td>
                        <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                          <strong>{inq.name}</strong>
                          <span style={{ fontSize: "12px", color: "#8e9ab2" }}>📧 {inq.email}</span>
                          {inq.phone && (
                            <span style={{ fontSize: "12px", color: "#8e9ab2" }}>📞 {inq.phone}</span>
                          )}
                        </div>
                      </td>
                      <td><strong>{inq.subject || "No Subject"}</strong></td>
                      <td>
                        <p style={{
                          whiteSpace: "pre-wrap",
                          fontSize: "14px",
                          color: "rgba(255, 255, 255, 0.8)",
                          textAlign: "justify",
                          maxWidth: "400px"
                        }}>{inq.message}</p>
                      </td>
                      <td>{new Date(inq.createdAt).toLocaleString()}</td>
                      <td>
                        <button onClick={() => handleDelete(inq._id)} className="btn-danger">
                          Delete
                        </button>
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
