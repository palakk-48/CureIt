// src/pages/Billing.jsx
import React, { useState } from "react";
import Toast from "../components/Toast.jsx";

const invoices = [
  { id: "INV-001", client: "Amit Upadhyay", amount: 2500, status: "Paid", date: "10 Aug 2024", plan: "Monthly Consultation", avatar: "AU", color: "#43B89C" },
  { id: "INV-002", client: "Vedika Gaur", amount: 3000, status: "Paid", date: "10 Aug 2024", plan: "Premium Diet + Consultation", avatar: "VG", color: "#F7B731" },
  { id: "INV-003", client: "Deepika Roy", amount: 1500, status: "Pending", date: "10 Aug 2024", plan: "Basic Consultation", avatar: "DR", color: "#FF6584" },
  { id: "INV-004", client: "Peter Jonson", amount: 2800, status: "Paid", date: "12 Jul 2024", plan: "PCOD Management", avatar: "PJ", color: "#6C63FF" },
  { id: "INV-005", client: "Prateek Garg", amount: 2000, status: "Overdue", date: "10 Jul 2024", plan: "Diabetes Diet Plan", avatar: "PG", color: "#45AAF2" },
];

const Billing = () => {
  const [toast, setToast] = useState(null);
  const totalRevenue = invoices.filter(i => i.status === "Paid").reduce((a, i) => a + i.amount, 0);
  const pending = invoices.filter(i => i.status !== "Paid").reduce((a, i) => a + i.amount, 0);

  return (
    <div className="page-container">
      {toast && <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
      <div className="page-header">
        <div>
          <h1 className="page-title">Billing & Invoices</h1>
          <p className="page-subtitle">{invoices.length} invoices this month</p>
        </div>
        <button className="btn btn-primary" onClick={() => setToast({ msg: "Invoice created!", type: "success" })}>+ New Invoice</button>
      </div>

      <div className="grid-3" style={{ marginBottom: 24 }}>
        {[
          { label: "Total Revenue", value: `₹${totalRevenue.toLocaleString()}`, icon: "💰", color: "#22C55E" },
          { label: "Pending Amount", value: `₹${pending.toLocaleString()}`, icon: "⏳", color: "#F59E0B" },
          { label: "This Month's Clients", value: "10", icon: "👥", color: "#6C63FF" },
        ].map((s, i) => (
          <div key={i} className="card animate-fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
            <div className="card-body" style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ width: 48, height: 48, borderRadius: 12, background: `${s.color}18`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>{s.icon}</div>
              <div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 700, color: s.color }}>{s.value}</div>
                <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{s.label}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="card animate-fade-up">
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Invoice</th><th>Client</th><th>Plan</th><th>Amount</th><th>Date</th><th>Status</th><th>Action</th></tr>
            </thead>
            <tbody>
              {invoices.map(inv => (
                <tr key={inv.id}>
                  <td style={{ fontWeight: 600, color: "var(--primary)" }}>{inv.id}</td>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div className="avatar" style={{ background: inv.color, width: 32, height: 32, fontSize: 11 }}>{inv.avatar}</div>
                      {inv.client}
                    </div>
                  </td>
                  <td style={{ color: "var(--text-secondary)", fontSize: 13 }}>{inv.plan}</td>
                  <td style={{ fontWeight: 700 }}>₹{inv.amount.toLocaleString()}</td>
                  <td style={{ color: "var(--text-secondary)" }}>{inv.date}</td>
                  <td>
                    <span className={`badge badge-${inv.status === "Paid" ? "active" : inv.status === "Pending" ? "pending" : "inactive"}`}>
                      {inv.status}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: "flex", gap: 6 }}>
                      <button className="btn btn-sm btn-secondary" onClick={() => setToast({ msg: "Invoice downloaded!", type: "success" })}>↓ PDF</button>
                      {inv.status !== "Paid" && (
                        <button className="btn btn-sm" style={{ background: "#DCFCE7", color: "#16A34A" }} onClick={() => setToast({ msg: "Marked as paid!", type: "success" })}>Mark Paid</button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Billing;
