import React, { useState } from "react";
import { useAuth, useTheme } from "../context/AppContext";

export default function LoginPage() {
  const { login, error } = useAuth();
  const { dark, toggle } = useTheme();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = (e) => { e.preventDefault(); login(email, password); };
  const fillDemo = (type) => {
    if (type === "student") { setEmail("arjun@student.com"); setPassword("student123"); }
    else { setEmail("faculty@lakshya.com"); setPassword("faculty123"); }
  };

  const bg = dark ? "linear-gradient(135deg,#0f172a 0%,#1e1b4b 100%)" : "linear-gradient(135deg,#e0f2fe 0%,#f0fdf4 100%)";
  const cardBg = dark ? "#1e293b" : "#ffffff";
  const border = dark ? "#334155" : "#e2e8f0";
  const textColor = dark ? "#f1f5f9" : "#0f172a";
  const subColor = dark ? "#94a3b8" : "#64748b";
  const inputBg = dark ? "#0f172a" : "#f8fafc";

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: bg, fontFamily: "'Segoe UI', sans-serif", transition: "background 0.3s", padding: "20px 16px" }}>
      <style>{`
        .login-card { width: 100%; max-width: 420px; }
        .demo-row { display: flex; gap: 8px; margin-bottom: 24px; }
        .demo-row button { flex: 1; }
      `}</style>

      <button onClick={toggle} style={{
        position: "fixed", top: 16, right: 16, padding: "8px 16px", borderRadius: 20,
        border: "none", cursor: "pointer", fontWeight: 600, fontSize: 13,
        background: dark ? "#334155" : "#fff", color: dark ? "#e2e8f0" : "#334155", boxShadow: "0 2px 8px rgba(0,0,0,0.15)", zIndex: 10
      }}>{dark ? "☀️ Light" : "🌙 Dark"}</button>

      <div className="login-card" style={{ background: cardBg, borderRadius: 20, padding: "40px 28px", boxShadow: "0 25px 60px rgba(0,0,0,0.12)", border: `1px solid ${border}` }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ width: 60, height: 60, borderRadius: 16, background: "linear-gradient(135deg,#6366f1,#8b5cf6)", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 28, marginBottom: 12, boxShadow: "0 8px 20px rgba(99,102,241,0.4)" }}>🎓</div>
          <h1 style={{ margin: 0, fontSize: 24, fontWeight: 800, color: textColor }}>Lakshya Academy</h1>
          <p style={{ margin: "6px 0 0", color: subColor, fontSize: 14 }}>Student Management Portal</p>
        </div>

        <div className="demo-row">
          <button onClick={() => fillDemo("student")} style={{ padding: "8px 0", borderRadius: 8, border: "1.5px solid #6366f1", background: "transparent", color: "#6366f1", cursor: "pointer", fontWeight: 600, fontSize: 12 }}>Demo: Student</button>
          <button onClick={() => fillDemo("faculty")} style={{ padding: "8px 0", borderRadius: 8, border: "1.5px solid #10b981", background: "transparent", color: "#10b981", cursor: "pointer", fontWeight: 600, fontSize: 12 }}>Demo: Faculty</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: "block", marginBottom: 6, fontSize: 13, fontWeight: 600, color: subColor }}>Email</label>
            <input value={email} onChange={e => setEmail(e.target.value)} type="email" placeholder="Enter your email" required
              style={{ width: "100%", padding: "12px 14px", borderRadius: 10, fontSize: 14, boxSizing: "border-box", border: `1.5px solid ${border}`, background: inputBg, color: textColor, outline: "none" }} />
          </div>
          <div style={{ marginBottom: 8 }}>
            <label style={{ display: "block", marginBottom: 6, fontSize: 13, fontWeight: 600, color: subColor }}>Password</label>
            <div style={{ position: "relative" }}>
              <input value={password} onChange={e => setPassword(e.target.value)} type={showPass ? "text" : "password"} placeholder="Enter your password" required
                style={{ width: "100%", padding: "12px 40px 12px 14px", borderRadius: 10, fontSize: 14, boxSizing: "border-box", border: `1.5px solid ${border}`, background: inputBg, color: textColor, outline: "none" }} />
              <button type="button" onClick={() => setShowPass(s => !s)} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", fontSize: 16, color: "#94a3b8" }}>{showPass ? "🙈" : "👁️"}</button>
            </div>
          </div>
          {error && <p style={{ color: "#ef4444", fontSize: 13, margin: "8px 0" }}>{error}</p>}
          <button type="submit" style={{ width: "100%", padding: "13px", borderRadius: 10, border: "none", cursor: "pointer", marginTop: 16, background: "linear-gradient(135deg,#6366f1,#8b5cf6)", color: "#fff", fontWeight: 700, fontSize: 15, boxShadow: "0 4px 15px rgba(99,102,241,0.4)" }}>Sign In →</button>
        </form>
      </div>
    </div>
  );
}