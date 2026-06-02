import { useState, useEffect } from "react";

const API_BASE = "http://localhost:5000/api";

export default function SettingsAdmin() {
  const [formData, setFormData] = useState({
    experienceYears: "",
    projectsCompleted: "",
    esteemedClients: "",
    serviceDomains: "",
    contactPhone: "",
    contactEmail: "",
    officeAddress: ""
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    async function loadSettings() {
      try {
        const res = await fetch(`${API_BASE}/settings`);
        const data = await res.json();
        setFormData({
          experienceYears: data.experienceYears || "15+",
          projectsCompleted: data.projectsCompleted || "500+",
          esteemedClients: data.esteemedClients || "50+",
          serviceDomains: data.serviceDomains || "8+",
          contactPhone: data.contactPhone || "7007097850",
          contactEmail: data.contactEmail || "info@tdemsgroup.com",
          officeAddress: data.officeAddress || "Lucknow, Uttar Pradesh, India"
        });
      } catch (error) {
        console.error("Failed to load settings:", error);
      } finally {
        setLoading(false);
      }
    }
    loadSettings();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(false);
    try {
      const res = await fetch(`${API_BASE}/settings`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        setSuccess(true);
        setTimeout(() => setSuccess(false), 3000);
      }
    } catch (error) {
      console.error("Failed to save settings:", error);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="loading">Loading settings data...</div>;

  return (
    <div>
      <div className="page-title-section">
        <h1 className="page-title">Site <span>Settings</span></h1>
      </div>

      <div className="form-card">
        <h2 className="form-title">Global Dynamic Properties</h2>
        <form onSubmit={handleSubmit}>
          
          <h3 style={{ color: "#ffffff", fontSize: "16px", marginBottom: "16px", borderBottom: "1px dashed rgba(255,255,255,0.08)", paddingBottom: "8px" }}>📊 Home Page Counters (Stats)</h3>
          
          <div className="form-group" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
            <div>
              <label className="form-label">Years of Experience Count</label>
              <input
                type="text"
                name="experienceYears"
                value={formData.experienceYears}
                onChange={handleInputChange}
                className="form-control"
                placeholder="15+"
                required
              />
            </div>
            <div>
              <label className="form-label">Projects Completed Count</label>
              <input
                type="text"
                name="projectsCompleted"
                value={formData.projectsCompleted}
                onChange={handleInputChange}
                className="form-control"
                placeholder="500+"
                required
              />
            </div>
          </div>

          <div className="form-group" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
            <div>
              <label className="form-label">Esteemed Clients Count</label>
              <input
                type="text"
                name="esteemedClients"
                value={formData.esteemedClients}
                onChange={handleInputChange}
                className="form-control"
                placeholder="50+"
                required
              />
            </div>
            <div>
              <label className="form-label">Service Domains Count</label>
              <input
                type="text"
                name="serviceDomains"
                value={formData.serviceDomains}
                onChange={handleInputChange}
                className="form-control"
                placeholder="8+"
                required
              />
            </div>
          </div>

          <h3 style={{ color: "#ffffff", fontSize: "16px", marginTop: "32px", marginBottom: "16px", borderBottom: "1px dashed rgba(255,255,255,0.08)", paddingBottom: "8px" }}>📞 Contact Points & Brand Settings</h3>

          <div className="form-group" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
            <div>
              <label className="form-label">Telephone / Phone Number</label>
              <input
                type="text"
                name="contactPhone"
                value={formData.contactPhone}
                onChange={handleInputChange}
                className="form-control"
                placeholder="7007097850"
                required
              />
            </div>
            <div>
              <label className="form-label">Office Support Email Address</label>
              <input
                type="email"
                name="contactEmail"
                value={formData.contactEmail}
                onChange={handleInputChange}
                className="form-control"
                placeholder="info@tdemsgroup.com"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Main Corporate Address</label>
            <input
              type="text"
              name="officeAddress"
              value={formData.officeAddress}
              onChange={handleInputChange}
              className="form-control"
              placeholder="Lucknow, Uttar Pradesh, India"
              required
            />
          </div>

          {success && (
            <div style={{
              background: "rgba(26, 122, 74, 0.15)",
              color: "#1a7a4a",
              border: "1px solid #1a7a4a",
              borderRadius: "6px",
              padding: "12px",
              marginBottom: "20px",
              fontSize: "14px",
              fontWeight: "700"
            }}>
              ✓ Configuration settings saved successfully! Changes are synced with the website.
            </div>
          )}

          <div className="form-actions">
            <button type="submit" className="btn-primary" disabled={saving}>
              {saving ? "Saving Changes..." : "Save Settings"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
