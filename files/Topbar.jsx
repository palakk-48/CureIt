// src/components/Topbar.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

const Topbar = () => {
  const { searchQuery, setSearchQuery, notifications, msgs } = useApp();
  const [showNotif, setShowNotif] = useState(false);
  const navigate = useNavigate();
  const unreadMsgs = msgs.filter(m => m.unread).length;

  return (
    <header className="topbar">
      <div className="topbar-brand">
        <span>N</span> NutriWise
      </div>

      <div className="search-bar">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Search clients, objectives..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="topbar-actions">
        <button className="icon-btn" onClick={() => navigate("/messages")} title="Messages">
          💬
          {unreadMsgs > 0 && <span className="notif-badge">{unreadMsgs}</span>}
        </button>

        <div style={{ position: "relative" }}>
          <button className="icon-btn" onClick={() => setShowNotif(v => !v)} title="Notifications">
            🔔
            {notifications > 0 && <span className="notif-badge">{notifications}</span>}
          </button>
          {showNotif && (
            <div style={{
              position: "absolute", top: "48px", right: 0, background: "white",
              border: "1px solid var(--border)", borderRadius: "14px", width: "300px",
              boxShadow: "var(--shadow-lg)", zIndex: 100, padding: "12px", animation: "fadeInUp 0.2s ease"
            }}>
              <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 10 }}>Notifications</div>
              {[
                { icon: "📅", text: "Poonam Jian requested an appointment", time: "2 min ago" },
                { icon: "💬", text: "Amit Upadhyay sent a message", time: "15 min ago" },
                { icon: "🥗", text: "3 pending diet charts need review", time: "1 hr ago" },
              ].map((n, i) => (
                <div key={i} style={{ display: "flex", gap: 10, padding: "8px 0", borderBottom: i < 2 ? "1px solid var(--border)" : "none" }}>
                  <span style={{ fontSize: 20 }}>{n.icon}</span>
                  <div>
                    <div style={{ fontSize: 13 }}>{n.text}</div>
                    <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>{n.time}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="avatar" style={{ background: "var(--primary-light)" }} title="Dr. Muskan">
          DM
        </div>
      </div>
    </header>
  );
};

export default Topbar;
