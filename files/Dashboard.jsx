// src/pages/Dashboard.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { useApp } from "../context/AppContext";
import { clientsGrowthData, followUps, pendingDiets } from "../data/mockData";
import Toast from "../components/Toast.jsx";

const Calendar = ({ currentDate }) => {
  const [viewDate, setViewDate] = useState(currentDate);

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const today = currentDate.getDate();
  const thisMonth = currentDate.getMonth();
  const thisYear = currentDate.getFullYear();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthNames = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const dayNames = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

  const cells = [];
  const prevDays = new Date(year, month, 0).getDate();
  for (let i = firstDay - 1; i >= 0; i--) cells.push({ day: prevDays - i, other: true });
  for (let i = 1; i <= daysInMonth; i++) cells.push({ day: i });
  while (cells.length % 7 !== 0) cells.push({ day: cells.length - daysInMonth - firstDay + 1, other: true });

  const hasAppt = [8, 12, 15, 18, 22];

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
        <span style={{ fontWeight: 700, fontSize: 14 }}>
          {monthNames[month]} {year}
        </span>
        <div style={{ display: "flex", gap: 6 }}>
          <button className="page-btn" onClick={() => setViewDate(new Date(year, month - 1, 1))}>‹</button>
          <button className="page-btn" onClick={() => setViewDate(new Date(year, month + 1, 1))}>›</button>
        </div>
      </div>
      <div className="cal-grid">
        {dayNames.map(d => <div key={d} className="cal-day-name">{d}</div>)}
        {cells.map((c, i) => {
          const isToday = !c.other && c.day === today && month === thisMonth && year === thisYear;
          const appt = !c.other && hasAppt.includes(c.day);
          return (
            <div key={i} className={`cal-day${c.other ? " other-month" : ""}${appt ? " has-appt" : ""}`}>
              {isToday ? <div className="cal-day today">{c.day}</div> : c.day}
            </div>
          );
        })}
      </div>
    </div>
  );
};

const FollowUpCard = ({ item }) => {
  const emojis = ["🥗", "🥣", "🍱", "🥑", "🍛"];
  const emoji = emojis[item.id % emojis.length];
  return (
    <div className="followup-card">
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div className="avatar" style={{ background: item.color }}>{item.avatar}</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14 }}>{item.client}</div>
            <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{item.age} years old</div>
          </div>
        </div>
        <span style={{ fontSize: 11, color: "var(--text-muted)" }}>{item.date}</span>
      </div>
      <div style={{ fontSize: 13, color: "var(--text-secondary)", margin: "8px 0 4px" }}>{item.meal}</div>
      <div className="meal-img">{emoji}</div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <div style={{ width: 8, height: 8, background: "#22C55E", borderRadius: "50%" }} />
          <span style={{ fontSize: 12, color: "var(--text-secondary)" }}>{item.mealTime}</span>
        </div>
        <div style={{ display: "flex", gap: 8, fontSize: 16 }}>
          <span style={{ cursor: "pointer" }}>📤</span>
          <span style={{ cursor: "pointer" }}>❤️</span>
          <span style={{ cursor: "pointer" }}>💬</span>
        </div>
      </div>
    </div>
  );
};

const Dashboard = () => {
  const { stats, appointments, acceptAppointment, rejectAppointment, currentDate } = useApp();
  const navigate = useNavigate();
  const [toast, setToast] = useState(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setAnimated(true), 100);
    return () => clearTimeout(t);
  }, []);

  const pendingAppts = appointments.filter(a => a.status === "pending");
  const upcomingAppts = appointments.filter(a => a.status === "upcoming");

  const handleAccept = (id) => {
    acceptAppointment(id);
    setToast({ msg: "Appointment accepted!", type: "success" });
  };
  const handleReject = (id) => {
    rejectAppointment(id);
    setToast({ msg: "Appointment rejected.", type: "error" });
  };

  return (
    <div className="page-container" style={{ display: "flex", gap: 24, padding: 24 }}>
      {toast && <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />}

      {/* Left + Center */}
      <div style={{ flex: 1, minWidth: 0 }}>
        {/* Greeting */}
        <div className={`greeting-banner ${animated ? "animate-fade-up" : ""}`} style={{ opacity: animated ? 1 : 0 }}>
          <div className="greeting-text">
            <h2>Good Morning <span>Dt. Muskan!</span></h2>
            <p>You have {stats.todayAppointments} appointments today · {stats.pendingDiets} pending diet charts</p>
          </div>
          <button className="btn btn-primary" onClick={() => navigate("/appointments")}>
            View Schedule →
          </button>
        </div>

        {/* Stats */}
        <div className="stats-row animate-fade-up" style={{ animationDelay: "0.1s" }}>
          {[
            { icon: "👤", value: stats.todayAppointments, label: "Today's Appointments" },
            { icon: "🥗", value: stats.pendingDiets, label: "Pending Diets" },
            { icon: "📋", value: stats.appointmentRequests, label: "Appointment Requests" },
            { icon: "👥", value: stats.activeClients, label: "Active Clients" },
          ].map((s, i) => (
            <div className="stat-pill" key={i}>
              <div className="stat-icon">{s.icon}</div>
              <div className="stat-info">
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid-2" style={{ marginBottom: 24 }}>
          {/* Appointment Requests */}
          <div className="card animate-fade-up" style={{ animationDelay: "0.2s" }}>
            <div className="card-header">
              <span className="card-title">Appointment Requests</span>
              <button className="btn btn-sm btn-secondary" onClick={() => navigate("/appointments")}>View All</button>
            </div>
            <div className="card-body">
              {pendingAppts.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">📅</div>
                  <h3>No pending requests</h3>
                </div>
              ) : pendingAppts.map(a => (
                <div key={a.id} className="appt-card">
                  <div className="avatar" style={{ background: a.color, width: 38, height: 38, fontSize: 12 }}>{a.avatar}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{a.client}</div>
                    <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{a.age} years old</div>
                    <div style={{ fontSize: 11, color: "var(--primary)", marginTop: 2 }}>📅 {a.time} | {a.date}</div>
                  </div>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button className="action-btn action-accept" onClick={() => handleAccept(a.id)}>✓</button>
                    <button className="action-btn action-reject" onClick={() => handleReject(a.id)}>✕</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Appointments */}
          <div className="card animate-fade-up" style={{ animationDelay: "0.25s" }}>
            <div className="card-header">
              <span className="card-title">Upcoming Appointments</span>
              <span style={{ fontSize: 12, color: "var(--text-muted)" }}>📅 15 Aug 2024</span>
            </div>
            <div className="card-body">
              {upcomingAppts.map(a => (
                <div key={a.id} className="appt-card">
                  <div className="avatar" style={{ background: a.color, width: 38, height: 38, fontSize: 12 }}>{a.avatar}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{a.client}</div>
                    <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{a.age} yrs · {a.week}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <span style={{ fontSize: 12, color: "var(--primary)", fontWeight: 600 }}>{a.time}</span>
                    <button className="icon-btn" style={{ marginTop: 4, width: 28, height: 28, fontSize: 14 }}>📄</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid-2">
          {/* Pending Diets */}
          <div className="card animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <div className="card-header">
              <span className="card-title">Pending Diets</span>
              <button className="btn btn-sm btn-secondary" onClick={() => navigate("/diets")}>↗</button>
            </div>
            <div className="card-body">
              {pendingDiets.map(d => (
                <div key={d.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: "1px solid var(--border)" }}>
                  <div className="avatar" style={{ background: d.color, width: 36, height: 36, fontSize: 12 }}>{d.avatar}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{d.client}</div>
                    <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{d.date} · {d.chart}</div>
                  </div>
                  <button className="action-btn" style={{ background: "var(--bg)", color: "var(--primary)", fontSize: 18 }}>+</button>
                </div>
              ))}
            </div>
          </div>

          {/* Clients this month */}
          <div className="card animate-fade-up" style={{ animationDelay: "0.35s" }}>
            <div className="card-header">
              <span className="card-title">Clients this Month</span>
              <button className="btn btn-sm btn-secondary" onClick={() => navigate("/clients")}>↗</button>
            </div>
            <div className="card-body">
              <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 8 }}>
                <span style={{ fontFamily: "var(--font-display)", fontSize: 28, fontWeight: 700 }}>10</span>
                <span style={{ fontSize: 13, color: "var(--text-muted)" }}>Clients this Month</span>
                <span style={{ marginLeft: "auto", fontSize: 13, color: "var(--text-muted)" }}>198 Total clients</span>
              </div>
              <ResponsiveContainer width="100%" height={100}>
                <LineChart data={clientsGrowthData}>
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis hide />
                  <Tooltip contentStyle={{ borderRadius: 8, border: "none", boxShadow: "var(--shadow-lg)", fontSize: 12 }} />
                  <Line type="monotone" dataKey="clients" stroke="var(--primary-light)" strokeWidth={2.5} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div style={{ width: 320, flexShrink: 0, display: "flex", flexDirection: "column", gap: 20 }}>
        {/* Calendar */}
        <div className="card animate-fade-up" style={{ animationDelay: "0.15s" }}>
          <div className="card-header">
            <span className="card-title">Schedule</span>
          </div>
          <div className="card-body">
            <Calendar currentDate={currentDate} />
          </div>
        </div>

        {/* Follow Ups */}
        <div className="card animate-fade-up" style={{ animationDelay: "0.2s", flex: 1 }}>
          <div className="card-header" style={{ marginBottom: 12 }}>
            <span className="card-title">Follow Ups</span>
            <div style={{ display: "flex", gap: 6 }}>
              <span className="badge badge-achiever">14 Achiever</span>
              <span className="badge badge-striver">07 Striver</span>
              <span className="badge badge-explorer">05 Explorer</span>
            </div>
          </div>
          <div className="card-body" style={{ overflowY: "auto", maxHeight: 480 }}>
            {followUps.map(f => <FollowUpCard key={f.id} item={f} />)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
