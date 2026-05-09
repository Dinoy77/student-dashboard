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
    <>
      <style>{`
        .navbar { height: 64px; background: ${bg}; border-bottom: 1px solid ${border}; display: flex; align-items: center; justify-content: space-between; padding: 0 20px; position: sticky; top: 0; z-index: 100; }
        .nav-brand-text { display: block; }
        .nav-brand-sub { display: block; }
        .nav-right { display: flex; align-items: center; gap: 10px; }
        .nav-theme-btn { padding: 6px 14px; border-radius: 20px; border: 1.5px solid ${border}; background: transparent; color: ${textColor}; cursor: pointer; font-weight: 600; font-size: 13px; white-space: nowrap; }
        .nav-logout { padding: 6px 14px; border-radius: 8px; border: 1.5px solid #ef4444; background: transparent; color: #ef4444; cursor: pointer; font-weight: 600; font-size: 13px; }
        .notif-dropdown { position: absolute; right: 0; top: 48px; width: 320px; background: ${bg}; border: 1px solid ${border}; border-radius: 14px; box-shadow: 0 20px 50px rgba(0,0,0,0.15); overflow: hidden; z-index: 200; }
        @media (max-width: 480px) {
          .navbar { padding: 0 14px; gap: 8px; }
          .nav-brand-sub { display: none; }
          .nav-theme-btn { padding: 6px 10px; font-size: 12px; }
          .nav-logout { padding: 6px 10px; font-size: 12px; }
          .notif-dropdown { width: calc(100vw - 28px); right: -10px; }
        }
      `}</style>
      <nav className="navbar">
        <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
          <div style={{ fontSize: 22 }}>🎓</div>
          <div>
            <div className="nav-brand-text" style={{ fontWeight: 800, fontSize: 15, color: textColor }}>Lakshya Academy</div>
            <div className="nav-brand-sub" style={{ fontSize: 11, color: subColor, textTransform: "capitalize" }}>{user?.role} Portal</div>
          </div>
        </div>

        <div className="nav-right">
          <button onClick={toggle} className="nav-theme-btn">{dark ? "☀️" : "🌙"} <span style={{ display: "inline" }}>{dark ? "Light" : "Dark"}</span></button>

          {user?.role === "student" && (
            <div style={{ position: "relative" }}>
              <button onClick={() => setShowNotif(s => !s)} style={{
                position: "relative", width: 38, height: 38, borderRadius: 10,
                border: `1.5px solid ${border}`, background: "transparent", cursor: "pointer", fontSize: 16
              }}>
                🔔
                {unread > 0 && (
                  <span style={{
                    position: "absolute", top: -4, right: -4, background: "#ef4444", color: "#fff",
                    width: 17, height: 17, borderRadius: "50%", fontSize: 10, fontWeight: 700,
                    display: "flex", alignItems: "center", justifyContent: "center"
                  }}>{unread}</span>
                )}
              </button>
              {showNotif && (
                <div className="notif-dropdown">
                  <div style={{ padding: "14px 16px", borderBottom: `1px solid ${border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontWeight: 700, color: textColor }}>Notifications</span>
                    <button onClick={markAllRead} style={{ background: "none", border: "none", color: "#6366f1", cursor: "pointer", fontSize: 12, fontWeight: 600 }}>Mark all read</button>
                  </div>
                  <div style={{ maxHeight: 300, overflowY: "auto" }}>
                    {notifs.map(n => (
                      <div key={n.id} style={{
                        padding: "12px 16px", borderBottom: `1px solid ${border}`,
                        background: n.read ? "transparent" : dark ? "rgba(99,102,241,0.08)" : "rgba(99,102,241,0.04)",
                        display: "flex", gap: 10
                      }}>
                        <span style={{ fontSize: 16 }}>{n.type === "warning" ? "⚠️" : n.type === "success" ? "✅" : "ℹ️"}</span>
                        <div style={{ flex: 1, minWidth: 0 }}>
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

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{
              width: 34, height: 34, borderRadius: "50%", background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
              display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 12, flexShrink: 0
            }}>{user?.avatar}</div>
            <button onClick={logout} className="nav-logout">Logout</button>
          </div>
        </div>
      </nav>
    </>
  );
}