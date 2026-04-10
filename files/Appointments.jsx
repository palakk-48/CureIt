// src/pages/Appointments.jsx
import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import Toast from "../components/Toast.jsx";

const TIME_SLOTS = ["09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"];

const Appointments = () => {
  const { appointments, acceptAppointment, rejectAppointment, allClients } = useApp();
  const [tab, setTab] = useState("requests");
  const [toast, setToast] = useState(null);
  const [showBooking, setShowBooking] = useState(false);
  const [bookForm, setBookForm] = useState({ client: "", time: "10:00 AM", date: "", notes: "" });

  const pending = appointments.filter(a => a.status === "pending");
  const upcoming = appointments.filter(a => a.status === "upcoming");

  const handleAccept = (id) => { acceptAppointment(id); setToast({ msg: "Appointment accepted!", type: "success" }); };
  const handleReject = (id) => { rejectAppointment(id); setToast({ msg: "Appointment rejected.", type: "error" }); };

  const handleBook = () => {
    if (!bookForm.client || !bookForm.date) { setToast({ msg: "Please fill all fields.", type: "error" }); return; }
    setToast({ msg: "Appointment booked successfully!", type: "success" });
    setShowBooking(false);
    setBookForm({ client: "", time: "10:00 AM", date: "", notes: "" });
  };

  return (
    <div className="page-container">
      {toast && <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />}

      {showBooking && (
        <div className="modal-overlay" onClick={() => setShowBooking(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">Book Appointment</h2>
              <button className="modal-close" onClick={() => setShowBooking(false)}>✕</button>
            </div>
            <div className="form-group">
              <label className="form-label">Select Client *</label>
              <select className="form-input" value={bookForm.client} onChange={e => setBookForm(p => ({ ...p, client: e.target.value }))}>
                <option value="">Choose client...</option>
                {allClients.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
              </select>
            </div>
            <div className="grid-2" style={{ gap: 12 }}>
              <div className="form-group">
                <label className="form-label">Date *</label>
                <input className="form-input" type="date" value={bookForm.date} onChange={e => setBookForm(p => ({ ...p, date: e.target.value }))} />
              </div>
              <div className="form-group">
                <label className="form-label">Time Slot</label>
                <select className="form-input" value={bookForm.time} onChange={e => setBookForm(p => ({ ...p, time: e.target.value }))}>
                  {TIME_SLOTS.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Notes</label>
              <input className="form-input" placeholder="Follow-up, first visit, etc." value={bookForm.notes} onChange={e => setBookForm(p => ({ ...p, notes: e.target.value }))} />
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setShowBooking(false)}>Cancel</button>
              <button className="btn btn-primary" style={{ flex: 1 }} onClick={handleBook}>Book →</button>
            </div>
          </div>
        </div>
      )}

      <div className="page-header">
        <div>
          <h1 className="page-title">Appointments</h1>
          <p className="page-subtitle">{pending.length} pending requests · {upcoming.length} upcoming today</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowBooking(true)}>+ Book Appointment</button>
      </div>

      <div className="tabs">
        <button className={`tab${tab === "requests" ? " active" : ""}`} onClick={() => setTab("requests")}>
          Requests {pending.length > 0 && <span style={{ background: "#EF4444", color: "white", borderRadius: "50%", padding: "1px 6px", fontSize: 11, marginLeft: 4 }}>{pending.length}</span>}
        </button>
        <button className={`tab${tab === "upcoming" ? " active" : ""}`} onClick={() => setTab("upcoming")}>Upcoming</button>
        <button className={`tab${tab === "all" ? " active" : ""}`} onClick={() => setTab("all")}>All</button>
      </div>

      {(tab === "requests") && (
        <div className="animate-fade">
          {pending.length === 0 ? (
            <div className="card"><div className="card-body">
              <div className="empty-state"><div className="empty-icon">🎉</div><h3>No pending requests</h3><p>All caught up!</p></div>
            </div></div>
          ) : pending.map(a => (
            <div key={a.id} className="card animate-fade-up" style={{ marginBottom: 12 }}>
              <div className="card-body" style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div className="avatar" style={{ background: a.color, width: 50, height: 50, fontSize: 15 }}>{a.avatar}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 16 }}>{a.client}</div>
                  <div style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 4 }}>{a.age} years old</div>
                  <div style={{ display: "flex", gap: 12, fontSize: 13, color: "var(--text-secondary)" }}>
                    <span>📅 {a.date}</span>
                    <span>⏰ {a.time}</span>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button className="btn btn-sm" style={{ background: "#DCFCE7", color: "#16A34A" }} onClick={() => handleAccept(a.id)}>✓ Accept</button>
                  <button className="btn btn-sm btn-danger" onClick={() => handleReject(a.id)}>✕ Reject</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {(tab === "upcoming") && (
        <div className="grid-2 animate-fade">
          {upcoming.length === 0 ? (
            <div className="card"><div className="card-body">
              <div className="empty-state"><div className="empty-icon">📅</div><h3>No upcoming appointments</h3></div>
            </div></div>
          ) : upcoming.map(a => (
            <div key={a.id} className="card animate-fade-up">
              <div className="card-body">
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                  <div className="avatar" style={{ background: a.color, width: 44, height: 44 }}>{a.avatar}</div>
                  <div>
                    <div style={{ fontWeight: 700 }}>{a.client}</div>
                    <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{a.age} yrs · {a.week}</div>
                  </div>
                  <span className="badge badge-active" style={{ marginLeft: "auto" }}>Confirmed</span>
                </div>
                <div style={{ background: "var(--bg)", borderRadius: 10, padding: "10px 14px", fontSize: 13, color: "var(--text-secondary)" }}>
                  <div>📅 {a.date}</div>
                  <div style={{ marginTop: 4 }}>⏰ {a.time}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "all" && (
        <div className="card animate-fade">
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Client</th><th>Date</th><th>Time</th><th>Status</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map(a => (
                  <tr key={a.id}>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div className="avatar" style={{ background: a.color, width: 34, height: 34, fontSize: 12 }}>{a.avatar}</div>
                        <div>
                          <div style={{ fontWeight: 600 }}>{a.client}</div>
                          <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{a.age} yrs</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ color: "var(--text-secondary)" }}>{a.date}</td>
                    <td style={{ color: "var(--text-secondary)" }}>{a.time}</td>
                    <td>
                      <span className={`badge badge-${a.status === "pending" ? "pending" : "active"}`}>
                        {a.status === "pending" ? "Pending" : "Confirmed"}
                      </span>
                    </td>
                    <td>
                      {a.status === "pending" ? (
                        <div style={{ display: "flex", gap: 6 }}>
                          <button className="btn btn-sm" style={{ background: "#DCFCE7", color: "#16A34A" }} onClick={() => handleAccept(a.id)}>✓</button>
                          <button className="btn btn-sm btn-danger" onClick={() => handleReject(a.id)}>✕</button>
                        </div>
                      ) : <span style={{ fontSize: 13, color: "var(--text-muted)" }}>Confirmed</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Appointments;
