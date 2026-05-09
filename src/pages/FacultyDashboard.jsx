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

export default function FacultyDashboard() {
  const { user } = useAuth();
  const { dark } = useTheme();
  const [enquiries, setEnquiries] = useState(ENQUIRIES);
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const [reply, setReply] = useState("");

  const bg = dark ? "#0f172a" : "#f8fafc";
  const card = dark ? "#1e293b" : "#fff";
  const border = dark ? "#334155" : "#e2e8f0";
  const textColor = dark ? "#f1f5f9" : "#0f172a";
  const subColor = dark ? "#94a3b8" : "#64748b";

  const filtered = filter === "All" ? enquiries : enquiries.filter(e => e.status === filter);

  const respond = (id) => {
    if (!reply.trim()) return;
    setEnquiries(es => es.map(e => e.id === id ? { ...e, status: "Resolved", response: reply } : e));
    setSelected(null); setReply("");
  };

  const inputStyle = { width: "100%", padding: "10px 14px", borderRadius: 10, fontSize: 14, boxSizing: "border-box", border: `1.5px solid ${border}`, background: dark ? "#0f172a" : "#f8fafc", color: textColor, outline: "none" };

  return (
    <div style={{ minHeight: "100vh", background: bg, fontFamily: "'Segoe UI', sans-serif" }}>
      <style>{`
        .fd-content { max-width: 1100px; margin: 0 auto; padding: 24px 16px; }
        .fd-hero { background: linear-gradient(135deg,#0891b2 0%,#0e7490 50%,#164e63 100%); border-radius: 16px; padding: 24px; margin-bottom: 24px; color: #fff; display: flex; justify-content: space-between; align-items: center; }
        .fd-hero-emoji { font-size: 52px; }
        .fd-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-bottom: 24px; }
        .fd-stat-card { background: ${card}; border-radius: 14px; padding: 16px 18px; border: 1px solid ${border}; display: flex; align-items: center; gap: 12px; }
        .fd-filters { display: flex; gap: 8px; margin-bottom: 18px; flex-wrap: wrap; }
        .enquiry-row { padding: 16px 18px; display: flex; gap: 14px; }
        .enquiry-row-right { flex: 1; min-width: 0; }
        .enquiry-meta { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 4px; gap: 8px; flex-wrap: wrap; }
        @media (max-width: 640px) {
          .fd-hero { padding: 18px 16px; }
          .fd-hero-emoji { font-size: 36px; }
          .fd-hero > div:first-child > div:first-child { font-size: 16px !important; }
          .fd-stats { grid-template-columns: repeat(2, 1fr); gap: 10px; }
          .fd-stat-card { padding: 12px 14px; }
          .enquiry-row { padding: 14px; gap: 10px; }
        }
        @media (max-width: 400px) {
          .fd-stats { grid-template-columns: 1fr 1fr; }
        }
      `}</style>

      <Navbar />
      <div className="fd-content">

        <div className="fd-hero">
          <div>
            <div style={{ fontSize: 20, fontWeight: 800 }}>Faculty Portal — {user.name} 👨‍🏫</div>
            <div style={{ opacity: 0.85, marginTop: 4, fontSize: 13 }}>{user.department} • {user.employeeId}</div>
          </div>
          <div className="fd-hero-emoji">🏫</div>
        </div>

        <div className="fd-stats">
          {[
            { icon: "📋", label: "Total", value: enquiries.length, color: "#6366f1" },
            { icon: "⏳", label: "Pending", value: enquiries.filter(e => e.status === "Pending").length, color: "#f59e0b" },
            { icon: "🔵", label: "In Review", value: enquiries.filter(e => e.status === "In Review").length, color: "#3b82f6" },
            { icon: "✅", label: "Resolved", value: enquiries.filter(e => e.status === "Resolved").length, color: "#10b981" },
          ].map(s => (
            <div key={s.label} className="fd-stat-card">
              <div style={{ width: 40, height: 40, borderRadius: 10, background: s.color + "20", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>{s.icon}</div>
              <div>
                <div style={{ fontSize: 22, fontWeight: 800, color: s.color }}>{s.value}</div>
                <div style={{ fontSize: 11, color: subColor }}>{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="fd-filters">
          {["All", "Pending", "In Review", "Resolved"].map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{
              padding: "8px 16px", borderRadius: 20, border: `1.5px solid ${filter === f ? "#6366f1" : border}`,
              background: filter === f ? "#6366f1" : "transparent", color: filter === f ? "#fff" : subColor,
              cursor: "pointer", fontWeight: 600, fontSize: 13
            }}>{f} ({f === "All" ? enquiries.length : enquiries.filter(e => e.status === f).length})</button>
          ))}
        </div>

        <div style={{ background: card, borderRadius: 16, border: `1px solid ${border}`, overflow: "hidden" }}>
          <div style={{ padding: "14px 18px", borderBottom: `1px solid ${border}`, fontWeight: 700, color: textColor, fontSize: 15 }}>Student Enquiries</div>
          {filtered.length === 0 && <div style={{ padding: 40, textAlign: "center", color: subColor }}>No enquiries found.</div>}
          {filtered.map((e, i) => (
            <div key={e.id} className="enquiry-row" style={{ borderBottom: i < filtered.length - 1 ? `1px solid ${border}` : "none" }}>
              <div style={{ width: 40, height: 40, borderRadius: "50%", background: "linear-gradient(135deg,#6366f1,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 13, flexShrink: 0 }}>
                {e.studentName.split(" ").map(n => n[0]).join("").slice(0, 2)}
              </div>
              <div className="enquiry-row-right">
                <div className="enquiry-meta">
                  <div style={{ fontWeight: 700, fontSize: 14, color: textColor }}>{e.studentName} <span style={{ color: subColor, fontWeight: 400, fontSize: 13 }}>({e.rollNo})</span></div>
                  <span style={{ padding: "3px 12px", borderRadius: 20, fontSize: 11, fontWeight: 700, background: STATUS_COLORS[e.status]?.bg, color: STATUS_COLORS[e.status]?.color, flexShrink: 0 }}>{e.status}</span>
                </div>
                <div style={{ fontSize: 13, color: textColor, fontWeight: 600 }}>{e.subject}</div>
                <div style={{ fontSize: 12, color: subColor, marginTop: 2 }}>{e.course} • {e.date}</div>
                <div style={{ fontSize: 12, color: subColor, marginTop: 4 }}>{e.message}</div>
                {e.response && (
                  <div style={{ marginTop: 8, background: dark ? "#052e16" : "#f0fdf4", border: `1px solid ${dark ? "#166534" : "#bbf7d0"}`, borderRadius: 8, padding: "8px 12px" }}>
                    <span style={{ fontSize: 11, color: "#16a34a", fontWeight: 700 }}>Response: </span>
                    <span style={{ fontSize: 12, color: dark ? "#86efac" : "#15803d" }}>{e.response}</span>
                  </div>
                )}
                {e.status !== "Resolved" && (
                  <div style={{ marginTop: 10 }}>
                    {selected?.id === e.id ? (
                      <div>
                        <textarea value={reply} onChange={ev => setReply(ev.target.value)} rows={3} placeholder="Type your response..." style={{ ...inputStyle, resize: "vertical", marginBottom: 8 }} />
                        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                          <button onClick={() => respond(e.id)} style={{ padding: "8px 20px", borderRadius: 8, border: "none", cursor: "pointer", background: "#10b981", color: "#fff", fontWeight: 600, fontSize: 13 }}>✓ Send Response</button>
                          <button onClick={() => { setSelected(null); setReply(""); }} style={{ padding: "8px 16px", borderRadius: 8, border: `1.5px solid ${border}`, cursor: "pointer", background: "transparent", color: textColor, fontWeight: 600, fontSize: 13 }}>Cancel</button>
                        </div>
                      </div>
                    ) : (
                      <button onClick={() => setSelected(e)} style={{ padding: "7px 16px", borderRadius: 8, border: "1.5px solid #6366f1", cursor: "pointer", background: "transparent", color: "#6366f1", fontWeight: 600, fontSize: 13 }}>💬 Respond</button>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      <Chatbot />
    </div>
  );
}