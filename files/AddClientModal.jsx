// src/components/AddClientModal.jsx
import React, { useState } from "react";
import { useApp } from "../context/AppContext";

const OBJECTIVES = ["Weight Management", "Energy Levels", "Diabetes", "PCOD", "Muscle Gain", "Heart Health", "Thyroid", "Gastro", "Pregnancy", "General Wellness"];

const AddClientModal = ({ onClose, onSuccess }) => {
  const { addClient } = useApp();
  const [form, setForm] = useState({ name: "", age: "", phone: "", objective: "Weight Management", status: "Active" });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.age || form.age < 1 || form.age > 120) e.age = "Valid age required";
    if (!form.phone.trim()) e.phone = "Phone is required";
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    addClient(form);
    onSuccess?.("Client added successfully!");
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">Add New Client</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="form-group">
          <label className="form-label">Full Name *</label>
          <input className="form-input" placeholder="e.g. Priya Sharma" value={form.name}
            onChange={e => setForm(p => ({ ...p, name: e.target.value }))} />
          {errors.name && <div style={{ color: "#EF4444", fontSize: 12, marginTop: 4 }}>{errors.name}</div>}
        </div>

        <div className="grid-2" style={{ gap: 12 }}>
          <div className="form-group">
            <label className="form-label">Age *</label>
            <input className="form-input" type="number" placeholder="e.g. 28" value={form.age}
              onChange={e => setForm(p => ({ ...p, age: e.target.value }))} />
            {errors.age && <div style={{ color: "#EF4444", fontSize: 12, marginTop: 4 }}>{errors.age}</div>}
          </div>
          <div className="form-group">
            <label className="form-label">Status</label>
            <select className="form-input" value={form.status}
              onChange={e => setForm(p => ({ ...p, status: e.target.value }))}>
              <option>Active</option>
              <option>Inactive</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Phone Number *</label>
          <input className="form-input" placeholder="+91 9876543210" value={form.phone}
            onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} />
          {errors.phone && <div style={{ color: "#EF4444", fontSize: 12, marginTop: 4 }}>{errors.phone}</div>}
        </div>

        <div className="form-group">
          <label className="form-label">Primary Objective</label>
          <select className="form-input" value={form.objective}
            onChange={e => setForm(p => ({ ...p, objective: e.target.value }))}>
            {OBJECTIVES.map(o => <option key={o}>{o}</option>)}
          </select>
        </div>

        <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
          <button className="btn btn-secondary" style={{ flex: 1 }} onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" style={{ flex: 1 }} onClick={handleSubmit}>+ Add Client</button>
        </div>
      </div>
    </div>
  );
};

export default AddClientModal;
