import React, { useState } from "react";
import { useAuth, useTheme } from "../context/AppContext";
import { ENQUIRIES } from "../data/mockData";
import Navbar from "../components/Navbar";
import Chatbot from "../components/Chatbot";

const STATUS_COLORS = {
  Resolved: { bg: "#dcfce7", color: "#16a34a" },
  Pending: { bg: "#fef3c7", color: "#d97706" },
  "In Review": { bg: "#dbeafe", color: "#2563eb" },
};

export default function StudentDashboard() {
  const { user } = useAuth();
  const { dark } = useTheme();
  const [tab, setTab] = useState("profile");
  const [showEnquiryForm, setShowEnquiryForm] = useState(false);
  const [enquiries, setEnquiries] = useState(ENQUIRIES.filter(e => e.studentId === user.id));
  const [form, setForm] = useState({ subject: "", message: "" });

  const bg = dark ? "#0f172a" : "#f8fafc";
  const card = dark ? "#1e293b" : "#fff";
  const border = dark ? "#334155" : "#e2e8f0";
  const textColor = dark ? "#f1f5f9" : "#0f172a";
  const subColor = dark ? "#94a3b8" : "#64748b";
  const inputBg = dark ? "#0f172a" : "#f8fafc";

  const inputStyle = { width: "100%", padding: "10px 14px", borderRadius: 10, fontSize: 14, boxSizing: "border-box", border: `1.5px solid ${border}`, background: inputBg, color: textColor, outline: "none" };

  const submitEnquiry = () => {
    if (!form.subject || !form.message) return;
    setEnquiries(e => [{ id: Date.now(), studentId: user.id, studentName: user.name, rollNo: user.rollNo, course: user.course, subject: form.subject, message: form.message, status: "Pending", date: new Date().toISOString().split("T")[0], response: null }, ...e]);
    setForm({ subject: "", message: "" });
    setShowEnquiryForm(false);
    setTab("enquiries");
  };

  return (
    <div style={{ minHeight: "100vh", background: bg, fontFamily: "'Segoe UI', sans-serif" }}>
      <style>{`
        .sd-content { max-width: 1100px; margin: 0 auto; padding: 24px 16px; }
        .hero-banner { background: linear-gradient(135deg,#6366f1 0%,#8b5cf6 50%,#a78bfa 100%); border-radius: 16px; padding: 24px 24px; margin-bottom: 24px; color: #fff; display: flex; justify-content: space-between; align-items: center; }
        .hero-emoji { font-size: 52px; }
        .stats-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin-bottom: 24px; }
        .stat-card { background: ${card}; border-radius: 14px; padding: 18px 20px; border: 1px solid ${border}; display: flex; align-items: center; gap: 14px; }
        .tab-bar { display: flex; gap: 4px; background: ${dark ? "#0f172a" : "#f1f5f9"}; border-radius: 12px; padding: 4px; margin-bottom: 20px; width: fit-content; }
        .profile-grid { display: grid; grid-template-columns: 1fr 2fr; gap: 18px; }
        .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
        .enquiry-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 18px; flex-wrap: wrap; gap: 10px; }
        @media (max-width: 640px) {
          .hero-banner { padding: 20px 18px; }
          .hero-emoji { font-size: 36px; }
          .hero-banner > div:first-child > div:first-child { font-size: 17px !important; }
          .stats-grid { grid-template-columns: 1fr; gap: 10px; }
          .stat-card { padding: 14px 16px; }
          .profile-grid { grid-template-columns: 1fr; }
          .info-grid { grid-template-columns: 1fr; }
          .tab-bar { width: 100%; }
          .tab-bar button { flex: 1; }
        }
        @media (min-width: 641px) and (max-width: 900px) {
          .stats-grid { grid-template-columns: repeat(3, 1fr); }
          .profile-grid { grid-template-columns: 1fr; }
          .info-grid { grid-template-columns: 1fr 1fr; }
        }
      `}</style>

      <Navbar />
      <div className="sd-content">

        <div className="hero-banner">
          <div>
            <div style={{ fontSize: 20, fontWeight: 800 }}>Welcome back, {user.name.split(" ")[0]}! 👋</div>
            <div style={{ opacity: 0.85, marginTop: 4, fontSize: 13 }}>{user.course} • {user.year} • Roll: {user.rollNo}</div>
          </div>
          <div className="hero-emoji">🎓</div>
        </div>

        <div className="stats-grid">
          {[
            { icon: "📋", label: "Total Enquiries", value: enquiries.length, color: "#6366f1" },
            { icon: "✅", label: "Resolved", value: enquiries.filter(e => e.status === "Resolved").length, color: "#10b981" },
            { icon: "⏳", label: "Pending", value: enquiries.filter(e => e.status === "Pending").length, color: "#f59e0b" },
          ].map(s => (
            <div key={s.label} className="stat-card">
              <div style={{ width: 46, height: 46, borderRadius: 12, background: s.color + "20", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>{s.icon}</div>
              <div>
                <div style={{ fontSize: 24, fontWeight: 800, color: s.color }}>{s.value}</div>
                <div style={{ fontSize: 12, color: subColor }}>{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="tab-bar">
          {[{ key: "profile", label: "👤 Profile" }, { key: "enquiries", label: "📋 Enquiries" }].map(t => (
            <button key={t.key} onClick={() => setTab(t.key)} style={{
              padding: "9px 22px", borderRadius: 10, border: "none", cursor: "pointer", fontWeight: 600, fontSize: 14,
              background: tab === t.key ? (dark ? "#1e293b" : "#fff") : "transparent",
              color: tab === t.key ? "#6366f1" : subColor,
              boxShadow: tab === t.key ? "0 2px 8px rgba(0,0,0,0.1)" : "none"
            }}>{t.label}</button>
          ))}
        </div>

        {tab === "profile" && (
          <div className="profile-grid">
            <div style={{ background: card, borderRadius: 16, padding: 24, border: `1px solid ${border}`, textAlign: "center" }}>
              <div style={{ width: 80, height: 80, borderRadius: "50%", margin: "0 auto 14px", background: "linear-gradient(135deg,#6366f1,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, color: "#fff", fontWeight: 800, boxShadow: "0 8px 20px rgba(99,102,241,0.4)" }}>{user.avatar}</div>
              <div style={{ fontWeight: 800, fontSize: 17, color: textColor }}>{user.name}</div>
              <div style={{ color: subColor, fontSize: 13, marginTop: 4 }}>{user.email}</div>
              <div style={{ marginTop: 12, padding: "5px 16px", borderRadius: 20, background: "#6366f120", color: "#6366f1", fontSize: 13, fontWeight: 600, display: "inline-block" }}>Student</div>
            </div>
            <div style={{ background: card, borderRadius: 16, padding: 24, border: `1px solid ${border}` }}>
              <div style={{ fontWeight: 700, fontSize: 15, color: textColor, marginBottom: 18 }}>Academic Information</div>
              <div className="info-grid">
                {[
                  { label: "Full Name", value: user.name }, { label: "Roll Number", value: user.rollNo },
                  { label: "Course", value: user.course }, { label: "Year", value: user.year },
                  { label: "Phone", value: user.phone }, { label: "College", value: user.college },
                ].map(f => (
                  <div key={f.label} style={{ background: dark ? "#0f172a" : "#f8fafc", borderRadius: 10, padding: "12px 14px", border: `1px solid ${border}` }}>
                    <div style={{ fontSize: 11, color: subColor, fontWeight: 600, textTransform: "uppercase", marginBottom: 4 }}>{f.label}</div>
                    <div style={{ fontSize: 14, color: textColor, fontWeight: 600 }}>{f.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === "enquiries" && (
          <div>
            <div className="enquiry-header">
              <div style={{ fontWeight: 700, fontSize: 16, color: textColor }}>My Enquiries</div>
              <button onClick={() => setShowEnquiryForm(s => !s)} style={{ padding: "10px 20px", borderRadius: 10, border: "none", cursor: "pointer", background: "linear-gradient(135deg,#6366f1,#8b5cf6)", color: "#fff", fontWeight: 600, fontSize: 14 }}>+ New Enquiry</button>
            </div>

            {showEnquiryForm && (
              <div style={{ background: card, borderRadius: 16, padding: 20, border: `1px solid ${border}`, marginBottom: 20 }}>
                <div style={{ fontWeight: 700, color: textColor, marginBottom: 16 }}>Raise New Enquiry</div>
                <div style={{ marginBottom: 14 }}>
                  <label style={{ display: "block", marginBottom: 6, fontSize: 13, fontWeight: 600, color: subColor }}>Subject</label>
                  <input value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))} placeholder="e.g. Attendance Issue" style={inputStyle} />
                </div>
                <div style={{ marginBottom: 16 }}>
                  <label style={{ display: "block", marginBottom: 6, fontSize: 13, fontWeight: 600, color: subColor }}>Message</label>
                  <textarea value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} rows={4} placeholder="Describe your enquiry..." style={{ ...inputStyle, resize: "vertical" }} />
                </div>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  <button onClick={submitEnquiry} style={{ padding: "10px 24px", borderRadius: 10, border: "none", cursor: "pointer", background: "linear-gradient(135deg,#6366f1,#8b5cf6)", color: "#fff", fontWeight: 600 }}>Submit</button>
                  <button onClick={() => setShowEnquiryForm(false)} style={{ padding: "10px 24px", borderRadius: 10, border: `1.5px solid ${border}`, cursor: "pointer", background: "transparent", color: textColor, fontWeight: 600 }}>Cancel</button>
                </div>
              </div>
            )}

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {enquiries.length === 0 && <div style={{ textAlign: "center", padding: 40, color: subColor }}>No enquiries yet.</div>}
              {enquiries.map(e => (
                <div key={e.id} style={{ background: card, borderRadius: 14, padding: 18, border: `1px solid ${border}` }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10, gap: 10 }}>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontWeight: 700, fontSize: 15, color: textColor }}>{e.subject}</div>
                      <div style={{ fontSize: 12, color: subColor, marginTop: 2 }}>Submitted: {e.date}</div>
                    </div>
                    <span style={{ padding: "4px 12px", borderRadius: 20, fontSize: 12, fontWeight: 700, background: STATUS_COLORS[e.status]?.bg, color: STATUS_COLORS[e.status]?.color, flexShrink: 0 }}>{e.status}</span>
                  </div>
                  <div style={{ fontSize: 13, color: subColor, marginBottom: 10 }}>{e.message}</div>
                  {e.response && (
                    <div style={{ background: dark ? "#0f172a" : "#f0fdf4", border: `1px solid ${dark ? "#166534" : "#bbf7d0"}`, borderRadius: 10, padding: "10px 14px" }}>
                      <div style={{ fontSize: 11, fontWeight: 700, color: "#16a34a", marginBottom: 4 }}>📩 FACULTY RESPONSE</div>
                      <div style={{ fontSize: 13, color: dark ? "#86efac" : "#15803d" }}>{e.response}</div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <Chatbot />
    </div>
  );
}