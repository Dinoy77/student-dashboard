import React, { useState } from "react";
import { useAuth, useTheme } from "../context/AppContext";
import { NOTIFICATIONS } from "../data/mockData";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { dark, toggle } = useTheme();
  const [showNotif, setShowNotif] = useState(false);
  const [notifs, setNotifs] = useState(NOTIFICATIONS);

  const unread = notifs.filter(n => !n.read).length;
  const bg = dark ? "#1e293b" : "#fff";
  const border = dark ? "#334155" : "#e2e8f0";
  const textColor = dark ? "#f1f5f9" : "#0f172a";
  const subColor = dark ? "#94a3b8" : "#64748b";
  const markAllRead = () => setNotifs(n => n.map(x => ({ ...x, read: true })));

  return (
    <nav style={{
      height: 64, background: bg, borderBottom: `1px solid ${border}`,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "0 24px", position: "sticky", top: 0, zIndex: 100,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ fontSize: 24 }}>🎓</div>
        <div>
          <div style={{ fontWeight: 800, fontSize: 16, color: textColor }}>Lakshya Academy</div>
          <div style={{ fontSize: 11, color: subColor, textTransform: "capitalize" }}>{user?.role} Portal</div>
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <button onClick={toggle} style={{
          padding: "6px 14px", borderRadius: 20, border: `1.5px solid ${border}`,
          background: "transparent", color: textColor, cursor: "pointer", fontWeight: 600, fontSize: 13
        }}>{dark ? "☀️ Light" : "🌙 Dark"}</button>

        {user?.role === "student" && (
          <div style={{ position: "relative" }}>
            <button onClick={() => setShowNotif(s => !s)} style={{
              position: "relative", width: 40, height: 40, borderRadius: 10,
              border: `1.5px solid ${border}`, background: "transparent", cursor: "pointer", fontSize: 18
            }}>
              🔔
              {unread > 0 && (
                <span style={{
                  position: "absolute", top: -4, right: -4, background: "#ef4444", color: "#fff",
                  width: 18, height: 18, borderRadius: "50%", fontSize: 10, fontWeight: 700,
                  display: "flex", alignItems: "center", justifyContent: "center"
                }}>{unread}</span>
              )}
            </button>
            {showNotif && (
              <div style={{
                position: "absolute", right: 0, top: 48, width: 340, background: bg,
                border: `1px solid ${border}`, borderRadius: 14, boxShadow: "0 20px 50px rgba(0,0,0,0.15)", overflow: "hidden", zIndex: 200
              }}>
                <div style={{ padding: "14px 16px", borderBottom: `1px solid ${border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontWeight: 700, color: textColor }}>Notifications</span>
                  <button onClick={markAllRead} style={{ background: "none", border: "none", color: "#6366f1", cursor: "pointer", fontSize: 12, fontWeight: 600 }}>Mark all read</button>
                </div>
                <div style={{ maxHeight: 320, overflowY: "auto" }}>
                  {notifs.map(n => (
                    <div key={n.id} style={{
                      padding: "12px 16px", borderBottom: `1px solid ${border}`,
                      background: n.read ? "transparent" : dark ? "rgba(99,102,241,0.08)" : "rgba(99,102,241,0.04)",
                      display: "flex", gap: 10
                    }}>
                      <span style={{ fontSize: 18 }}>{n.type === "warning" ? "⚠️" : n.type === "success" ? "✅" : "ℹ️"}</span>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 600, fontSize: 13, color: textColor }}>{n.title}</div>
                        <div style={{ fontSize: 12, color: subColor, marginTop: 2 }}>{n.message}</div>
                        <div style={{ fontSize: 11, color: subColor, marginTop: 4 }}>{n.time}</div>
                      </div>
                      {!n.read && <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#6366f1", flexShrink: 0, marginTop: 4 }} />}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
            display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 13
          }}>{user?.avatar}</div>
          <button onClick={logout} style={{
            padding: "6px 14px", borderRadius: 8, border: "1.5px solid #ef4444",
            background: "transparent", color: "#ef4444", cursor: "pointer", fontWeight: 600, fontSize: 13
          }}>Logout</button>
        </div>
      </div>
    </nav>
  );
}
