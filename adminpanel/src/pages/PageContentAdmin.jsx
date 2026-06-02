import { useState, useEffect } from "react";

const API_BASE = "http://localhost:5000/api";

const PAGE_SLUGS = [
  { slug: "geophysics", label: "🔬 Engineering Geophysics" },
  { slug: "services", label: "🛠️ Services Page" },
  { slug: "about", label: "🏢 About Page" },
  { slug: "training", label: "📚 Training Page" },
  { slug: "career", label: "🚀 Career Page" },
];

export default function PageContentAdmin() {
  const [selectedPage, setSelectedPage] = useState("geophysics");
  const [formData, setFormData] = useState({
    title: "", subtitle: "", introText: "", extraText: ""
  });
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState("");

  const loadPageContent = async (slug) => {
    setLoading(true);
    setSaveMsg("");
    try {
      const res = await fetch(`${API_BASE}/page-content/${slug}`);
      const data = await res.json();
      setFormData({
        title: data.title || "",
        subtitle: data.subtitle || "",
        introText: data.introText || "",
        extraText: data.extraText || "",
      });
    } catch (err) {
      console.error("Failed to load page content:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPageContent(selectedPage);
  }, [selectedPage]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSaveMsg("");
    try {
      const res = await fetch(`${API_BASE}/page-content/${selectedPage}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setSaveMsg("✅ Page content saved successfully!");
        setTimeout(() => setSaveMsg(""), 3000);
      } else {
        const err = await res.json();
        setSaveMsg("❌ Error: " + err.error);
      }
    } catch (err) {
      setSaveMsg("❌ Network error. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <div className="page-title-section">
        <h1 className="page-title">Manage <span>Page Content</span></h1>
        <p style={{ color: "#8e9ab2", fontSize: "14px", marginTop: "6px" }}>
          Edit the intro title, subtitle and description text shown at the top of each website page.
        </p>
      </div>

      {/* Page Selector */}
      <div className="form-card">
        <h2 className="form-title">Select Page to Edit</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
          {PAGE_SLUGS.map(({ slug, label }) => (
            <button
              key={slug}
              onClick={() => setSelectedPage(slug)}
              style={{
                padding: "10px 20px",
                borderRadius: "8px",
                border: "2px solid",
                borderColor: selectedPage === slug ? "#e85d04" : "#dde3f0",
                background: selectedPage === slug ? "#fff3ec" : "#ffffff",
                color: selectedPage === slug ? "#e85d04" : "#555",
                fontWeight: selectedPage === slug ? "700" : "500",
                fontSize: "13px",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Content Form */}
      <div className="form-card">
        <h2 className="form-title">
          Edit: {PAGE_SLUGS.find(p => p.slug === selectedPage)?.label}
        </h2>

        {loading ? (
          <div className="loading" style={{ padding: "30px 0", textAlign: "center" }}>
            Loading page content...
          </div>
        ) : (
          <form onSubmit={handleSave}>

            <div className="form-group">
              <label className="form-label">Page Title (Main Heading)</label>
              <input
                type="text" name="title" value={formData.title}
                onChange={handleInputChange} className="form-control"
                placeholder="e.g. Engineering Geophysics"
              />
              <small style={{ color: "#8e9ab2", fontSize: "12px" }}>
                The large H2 heading shown at the top of the page section.
              </small>
            </div>

            <div className="form-group">
              <label className="form-label">Subtitle</label>
              <input
                type="text" name="subtitle" value={formData.subtitle}
                onChange={handleInputChange} className="form-control"
                placeholder="e.g. Advanced Subsurface Investigation Services"
              />
              <small style={{ color: "#8e9ab2", fontSize: "12px" }}>
                Small colored tagline shown below the main heading.
              </small>
            </div>

            <div className="form-group">
              <label className="form-label">Introduction Paragraph</label>
              <textarea
                name="introText" value={formData.introText}
                onChange={handleInputChange} className="form-control"
                placeholder="Main introduction paragraph shown to users when they visit this section..."
                rows={5}
              />
              <small style={{ color: "#8e9ab2", fontSize: "12px" }}>
                First paragraph shown in the page section. Keep it concise and informative.
              </small>
            </div>

            <div className="form-group">
              <label className="form-label">Extra Description (Highlighted Box)</label>
              <textarea
                name="extraText" value={formData.extraText}
                onChange={handleInputChange} className="form-control"
                placeholder="Additional context shown in a highlighted box with a left border accent..."
                rows={4}
              />
              <small style={{ color: "#8e9ab2", fontSize: "12px" }}>
                Shown in a highlighted blue-border box below the intro paragraph.
              </small>
            </div>

            {/* Preview panel */}
            {(formData.title || formData.introText) && (
              <div style={{
                background: "#f8f9ff", border: "1px solid #dde3f0", borderRadius: "10px",
                padding: "20px", marginBottom: "20px"
              }}>
                <p style={{ fontSize: "11px", fontWeight: "700", color: "#8e9ab2", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "12px" }}>
                  Live Preview
                </p>
                {formData.title && (
                  <h3 style={{ fontSize: "20px", fontWeight: "900", color: "#1b2a4a", margin: "0 0 6px" }}>
                    {formData.title}
                  </h3>
                )}
                {formData.subtitle && (
                  <p style={{ fontSize: "13px", color: "#e85d04", fontWeight: "600", margin: "0 0 12px" }}>
                    {formData.subtitle}
                  </p>
                )}
                {formData.introText && (
                  <p style={{ fontSize: "13px", color: "#444", lineHeight: "1.8", margin: "0 0 10px" }}>
                    {formData.introText}
                  </p>
                )}
                {formData.extraText && (
                  <p style={{
                    fontSize: "13px", color: "#555", lineHeight: "1.8", margin: "0",
                    padding: "12px 16px", background: "#fff3ec",
                    borderLeft: "4px solid #e85d04", borderRadius: "0 6px 6px 0"
                  }}>
                    {formData.extraText}
                  </p>
                )}
              </div>
            )}

            {saveMsg && (
              <div style={{
                padding: "12px 16px", borderRadius: "8px", marginBottom: "16px",
                background: saveMsg.startsWith("✅") ? "#f0fff4" : "#fff5f5",
                color: saveMsg.startsWith("✅") ? "#276749" : "#c53030",
                fontSize: "13px", fontWeight: "600", border: "1px solid",
                borderColor: saveMsg.startsWith("✅") ? "#9ae6b4" : "#feb2b2",
              }}>
                {saveMsg}
              </div>
            )}

            <div className="form-actions">
              <button type="submit" className="btn-primary" disabled={saving}>
                {saving ? "Saving..." : "💾 Save Page Content"}
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => loadPageContent(selectedPage)}
              >
                ↩ Reset to Saved
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
