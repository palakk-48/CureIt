// src/pages/Reports.jsx
import React from "react";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const monthlyData = [
  { month: "Mar", clients: 8, revenue: 20000 },
  { month: "Apr", clients: 12, revenue: 30000 },
  { month: "May", clients: 18, revenue: 45000 },
  { month: "Jun", clients: 14, revenue: 35000 },
  { month: "Jul", clients: 20, revenue: 50000 },
  { month: "Aug", clients: 10, revenue: 25000 },
];

const objectiveData = [
  { name: "Weight Mgmt", value: 42, color: "#6C63FF" },
  { name: "Diabetes", value: 22, color: "#43B89C" },
  { name: "Energy", value: 18, color: "#F7B731" },
  { name: "PCOD", value: 10, color: "#FC5C7D" },
  { name: "Others", value: 8, color: "#45AAF2" },
];

const Reports = () => (
  <div className="page-container">
    <div className="page-header">
      <div>
        <h1 className="page-title">Reports & Analytics</h1>
        <p className="page-subtitle">Practice performance overview</p>
      </div>
      <button className="btn btn-primary">↓ Export Report</button>
    </div>

    <div className="grid-2 animate-fade-up" style={{ marginBottom: 24 }}>
      <div className="card">
        <div className="card-header"><span className="card-title">Monthly Clients</span></div>
        <div className="card-body">
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={monthlyData}>
              <XAxis dataKey="month" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip contentStyle={{ borderRadius: 8, border: "none", boxShadow: "var(--shadow-lg)" }} />
              <Bar dataKey="clients" fill="#6C63FF" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="card">
        <div className="card-header"><span className="card-title">Revenue Trend (₹)</span></div>
        <div className="card-body">
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={monthlyData}>
              <XAxis dataKey="month" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip contentStyle={{ borderRadius: 8, border: "none", boxShadow: "var(--shadow-lg)" }} formatter={v => `₹${v.toLocaleString()}`} />
              <Line type="monotone" dataKey="revenue" stroke="#43B89C" strokeWidth={3} dot={{ fill: "#43B89C", r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>

    <div className="grid-2 animate-fade-up" style={{ animationDelay: "0.1s" }}>
      <div className="card">
        <div className="card-header"><span className="card-title">Client Objectives</span></div>
        <div className="card-body" style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <ResponsiveContainer width="50%" height={160}>
            <PieChart>
              <Pie data={objectiveData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value" paddingAngle={3}>
                {objectiveData.map((d, i) => <Cell key={i} fill={d.color} />)}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div style={{ flex: 1 }}>
            {objectiveData.map(d => (
              <div key={d.name} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                <div style={{ width: 10, height: 10, borderRadius: 3, background: d.color, flexShrink: 0 }} />
                <span style={{ flex: 1, fontSize: 13 }}>{d.name}</span>
                <span style={{ fontWeight: 700, fontSize: 13 }}>{d.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header"><span className="card-title">Key Metrics</span></div>
        <div className="card-body">
          {[
            { label: "Avg Client Retention", value: "4.2 months", icon: "📊" },
            { label: "Consultation Completion Rate", value: "94%", icon: "✅" },
            { label: "Diet Plan Adherence", value: "78%", icon: "🥗" },
            { label: "Client Satisfaction Score", value: "4.7 / 5", icon: "⭐" },
            { label: "New Clients This Month", value: "10", icon: "👤" },
          ].map((m, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: i < 4 ? "1px solid var(--border)" : "none" }}>
              <span style={{ fontSize: 20 }}>{m.icon}</span>
              <span style={{ flex: 1, fontSize: 13, color: "var(--text-secondary)" }}>{m.label}</span>
              <span style={{ fontWeight: 700, color: "var(--primary)" }}>{m.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default Reports;
