// src/pages/Goals.jsx
import React from "react";

const goalData = [
  { client: "Amit Upadhyay", goal: "Lose 5 kg", progress: 72, color: "#43B89C" },
  { client: "Vedika Gaur", goal: "Control Blood Sugar", progress: 55, color: "#F7B731" },
  { client: "Pooja Jain", goal: "Lose 8 kg", progress: 38, color: "#FC5C7D" },
  { client: "Peter Jonson", goal: "Manage PCOD", progress: 85, color: "#6C63FF" },
  { client: "Rohit Sharma", goal: "Gain 3 kg Muscle", progress: 60, color: "#26de81" },
];

const Goals = () => (
  <div className="page-container">
    <div className="page-header">
      <div>
        <h1 className="page-title">Client Goals</h1>
        <p className="page-subtitle">Track your clients' progress toward their health objectives</p>
      </div>
    </div>
    <div className="grid-2 animate-fade-up">
      {goalData.map((g, i) => (
        <div key={i} className="card">
          <div className="card-body">
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{g.client}</div>
                <div style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 2 }}>🎯 {g.goal}</div>
              </div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 700, color: g.color }}>{g.progress}%</div>
            </div>
            <div style={{ background: "var(--bg)", borderRadius: 999, height: 10, overflow: "hidden" }}>
              <div style={{
                height: "100%", borderRadius: 999, background: g.color, width: `${g.progress}%`,
                transition: "width 0.8s ease", boxShadow: `0 2px 8px ${g.color}44`
              }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontSize: 12, color: "var(--text-muted)" }}>
              <span>Progress</span>
              <span>{g.progress >= 70 ? "🟢 On Track" : g.progress >= 40 ? "🟡 In Progress" : "🔴 Needs Attention"}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default Goals;
