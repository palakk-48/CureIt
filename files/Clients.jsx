// src/pages/Clients.jsx
import React, { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";
import AddClientModal from "../components/AddClientModal.jsx";
import Toast from "../components/Toast.jsx";

const ITEMS_PER_PAGE = 7;

const Clients = () => {
  const { clients, allClients, updateClientStatus, deleteClient } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [toast, setToast] = useState(null);
  const [filterStatus, setFilterStatus] = useState("All");
  const [page, setPage] = useState(1);
  const [confirmDelete, setConfirmDelete] = useState(null);

  useEffect(() => { setPage(1); }, [filterStatus, clients.length]);

  const filtered = filterStatus === "All" ? clients : clients.filter(c => c.status === filterStatus);
  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const activeCount = allClients.filter(c => c.status === "Active").length;

  return (
    <div className="page-container">
      {toast && <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
      {showModal && <AddClientModal onClose={() => setShowModal(false)} onSuccess={msg => setToast({ msg, type: "success" })} />}

      {confirmDelete && (
        <div className="modal-overlay" onClick={() => setConfirmDelete(null)}>
          <div className="modal" style={{ maxWidth: 360 }} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">Delete Client?</h2>
              <button className="modal-close" onClick={() => setConfirmDelete(null)}>✕</button>
            </div>
            <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 20 }}>
              Are you sure you want to remove <strong>{confirmDelete.name}</strong>? This cannot be undone.
            </p>
            <div style={{ display: "flex", gap: 10 }}>
              <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setConfirmDelete(null)}>Cancel</button>
              <button className="btn btn-danger" style={{ flex: 1 }} onClick={() => {
                deleteClient(confirmDelete.id);
                setConfirmDelete(null);
                setToast({ msg: "Client removed.", type: "error" });
              }}>Delete</button>
            </div>
          </div>
        </div>
      )}

      <div className="page-header">
        <div>
          <h1 className="page-title">Clients</h1>
          <p className="page-subtitle">Total Clients {allClients.length} · Active Clients {activeCount}</p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <div className="tabs" style={{ marginBottom: 0 }}>
            {["All", "Active", "Inactive"].map(s => (
              <button key={s} className={`tab${filterStatus === s ? " active" : ""}`} onClick={() => setFilterStatus(s)}>{s}</button>
            ))}
          </div>
          <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ Add new client</button>
        </div>
      </div>

      <div className="card animate-fade-up">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Client</th>
                <th>ID</th>
                <th>Status</th>
                <th>Join Date</th>
                <th>Objective</th>
                <th>Phone number</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={7}>
                    <div className="empty-state">
                      <div className="empty-icon">👥</div>
                      <h3>No clients found</h3>
                      <p>Try adjusting your filters or add a new client</p>
                    </div>
                  </td>
                </tr>
              ) : paginated.map(c => (
                <tr key={c.id} className="animate-fade">
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div className="avatar" style={{ background: c.color, width: 38, height: 38, fontSize: 13 }}>{c.avatar}</div>
                      <div>
                        <div style={{ fontWeight: 600 }}>{c.name}</div>
                        <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{c.age} years old</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ color: "var(--primary)", fontWeight: 600 }}>{c.id}</td>
                  <td>
                    <span className={`badge badge-${c.status.toLowerCase()}`}>{c.status}</span>
                  </td>
                  <td style={{ color: "var(--text-secondary)" }}>{c.joinDate}</td>
                  <td style={{ color: "var(--text-secondary)", maxWidth: 160 }}>{c.objective}</td>
                  <td style={{ color: "var(--text-secondary)" }}>{c.phone}</td>
                  <td>
                    <div style={{ display: "flex", gap: 6 }}>
                      <button className="icon-btn" style={{ width: 32, height: 32, fontSize: 14 }} title="View Info">📄</button>
                      <button className="icon-btn" style={{ width: 32, height: 32, fontSize: 14 }} title="Message">💬</button>
                      <button className="icon-btn" style={{ width: 32, height: 32, fontSize: 14 }}
                        title={c.status === "Active" ? "Deactivate" : "Activate"}
                        onClick={() => {
                          updateClientStatus(c.id, c.status === "Active" ? "Inactive" : "Active");
                          setToast({ msg: `Client marked as ${c.status === "Active" ? "Inactive" : "Active"}`, type: "info" });
                        }}>
                        {c.status === "Active" ? "🔴" : "🟢"}
                      </button>
                      <button className="icon-btn" style={{ width: 32, height: 32, fontSize: 14, color: "#EF4444" }}
                        title="Delete" onClick={() => setConfirmDelete(c)}>🗑</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="pagination">
            <button className="page-btn" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>‹</button>
            {Array.from({ length: totalPages }, (_, i) => (
              <button key={i} className={`page-btn${page === i + 1 ? " active" : ""}`} onClick={() => setPage(i + 1)}>{i + 1}</button>
            ))}
            <button className="page-btn" onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}>›</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Clients;
