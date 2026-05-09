import React, { useState, useRef, useEffect } from "react";
import { CHATBOT_RESPONSES } from "../data/mockData";
import { useTheme } from "../context/AppContext";

export default function Chatbot() {
  const { dark } = useTheme();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi! I'm your Lakshya Assistant 🎓 Ask me about attendance, fees, results, library, or enquiries." }
  ]);
  const [input, setInput] = useState("");
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const getReply = (text) => {
    const t = text.toLowerCase();
    if (t.includes("hello") || t.includes("hi") || t.includes("hey")) return CHATBOT_RESPONSES.greeting[Math.floor(Math.random() * 2)];
    if (t.includes("attend")) return CHATBOT_RESPONSES.attendance[0];
    if (t.includes("fee") || t.includes("payment")) return CHATBOT_RESPONSES.fee[0];
    if (t.includes("result") || t.includes("mark") || t.includes("grade")) return CHATBOT_RESPONSES.result[0];
    if (t.includes("library") || t.includes("book")) return CHATBOT_RESPONSES.library[0];
    if (t.includes("enquir") || t.includes("query") || t.includes("complaint")) return CHATBOT_RESPONSES.enquiry[0];
    return CHATBOT_RESPONSES.default[0];
  };

  const send = () => {
    if (!input.trim()) return;
    const userMsg = { from: "user", text: input };
    setMessages(m => [...m, userMsg]);
    setInput("");
    setTimeout(() => setMessages(m => [...m, { from: "bot", text: getReply(userMsg.text) }]), 600);
  };

  const bg = dark ? "#1e293b" : "#fff";
  const border = dark ? "#334155" : "#e2e8f0";
  const textColor = dark ? "#f1f5f9" : "#0f172a";
  const subColor = dark ? "#94a3b8" : "#64748b";

  return (
    <div style={{ position: "fixed", bottom: 24, right: 24, zIndex: 1000 }}>
      {open && (
        <div style={{
          width: 340, height: 460, background: bg, borderRadius: 18,
          boxShadow: "0 20px 60px rgba(0,0,0,0.2)", border: `1px solid ${border}`,
          display: "flex", flexDirection: "column", overflow: "hidden", marginBottom: 12
        }}>
          <div style={{ background: "linear-gradient(135deg,#6366f1,#8b5cf6)", padding: "16px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ fontSize: 22 }}>🤖</div>
              <div>
                <div style={{ color: "#fff", fontWeight: 700, fontSize: 14 }}>Lakshya Assistant</div>
                <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 11 }}>● Online</div>
              </div>
            </div>
            <button onClick={() => setOpen(false)} style={{ background: "rgba(255,255,255,0.2)", border: "none", borderRadius: 8, color: "#fff", cursor: "pointer", padding: "4px 10px", fontSize: 16 }}>×</button>
          </div>

          <div style={{ flex: 1, overflowY: "auto", padding: 16, display: "flex", flexDirection: "column", gap: 10 }}>
            {messages.map((m, i) => (
              <div key={i} style={{ display: "flex", justifyContent: m.from === "user" ? "flex-end" : "flex-start" }}>
                <div style={{
                  maxWidth: "80%", padding: "10px 14px",
                  borderRadius: m.from === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                  background: m.from === "user" ? "linear-gradient(135deg,#6366f1,#8b5cf6)" : dark ? "#0f172a" : "#f1f5f9",
                  color: m.from === "user" ? "#fff" : textColor, fontSize: 13, lineHeight: 1.5
                }}>{m.text}</div>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          <div style={{ padding: "0 12px 8px", display: "flex", gap: 6, flexWrap: "wrap" }}>
            {["Attendance", "Fees", "Library"].map(chip => (
              <button key={chip} onClick={() => setInput(chip)}
                style={{ padding: "4px 10px", borderRadius: 12, border: `1px solid ${border}`, background: "transparent", color: subColor, cursor: "pointer", fontSize: 11 }}>
                {chip}
              </button>
            ))}
          </div>

          <div style={{ padding: "10px 12px", borderTop: `1px solid ${border}`, display: "flex", gap: 8 }}>
            <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && send()}
              placeholder="Type a message..." style={{
                flex: 1, padding: "10px 14px", borderRadius: 12, border: `1.5px solid ${border}`,
                background: dark ? "#0f172a" : "#f8fafc", color: textColor, fontSize: 13, outline: "none"
              }} />
            <button onClick={send} style={{
              padding: "0 16px", borderRadius: 12, border: "none",
              background: "linear-gradient(135deg,#6366f1,#8b5cf6)", color: "#fff", cursor: "pointer", fontSize: 16
            }}>➤</button>
          </div>
        </div>
      )}
      <button onClick={() => setOpen(o => !o)} style={{
        width: 56, height: 56, borderRadius: "50%", border: "none", cursor: "pointer",
        background: "linear-gradient(135deg,#6366f1,#8b5cf6)", color: "#fff", fontSize: 26,
        boxShadow: "0 8px 25px rgba(99,102,241,0.5)", display: "flex", alignItems: "center", justifyContent: "center"
      }}>{open ? "×" : "💬"}</button>
    </div>
  );
}
