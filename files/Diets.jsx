// src/pages/Diets.jsx
import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import Toast from "../components/Toast.jsx";

const MEAL_ICONS = ["🌅", "☀️", "🌆", "🌙"];
const MEAL_NAMES = ["Breakfast", "Lunch", "Dinner", "Snacks"];

const Diets = () => {
  const { dietPlans, setDietPlans, allClients } = useApp();
  const [toast, setToast] = useState(null);
  const [selected, setSelected] = useState(null);
  const [showNew, setShowNew] = useState(false);
  const [newPlan, setNewPlan] = useState({ client: "", plan: "", calories: 1800, meals: ["", "", "", ""] });
  const [editMeals, setEditMeals] = useState(null);

  const handleCreatePlan = () => {
    if (!newPlan.client || !newPlan.plan) {
      setToast({ msg: "Please fill required fields.", type: "error" });
      return;
    }
    const clientData = allClients.find(c => c.name === newPlan.client);
    const plan = {
      id: Date.now(),
      ...newPlan,
      status: "Active",
      startDate: "15 Aug 2024",
      week: 1,
      avatar: newPlan.client.split(" ").map(n => n[0]).join("").slice(0, 2),
      color: clientData?.color || `hsl(${Math.random() * 360}, 65%, 55%)`,
      age: clientData?.age || "",
    };
    setDietPlans(prev => [plan, ...prev]);
    setToast({ msg: "Diet plan created!", type: "success" });
    setShowNew(false);
    setNewPlan({ client: "", plan: "", calories: 1800, meals: ["", "", "", ""] });
  };

  const handleUpdateMeals = () => {
    setDietPlans(prev => prev.map(p => p.id === selected.id ? { ...p, meals: editMeals } : p));
    setToast({ msg: "Diet plan updated!", type: "success" });
    setSelected(prev => ({ ...prev, meals: editMeals }));
    setEditMeals(null);
  };

  return (
    <div className="page-container">
      {toast && <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />}

      {showNew && (
        <div className="modal-overlay" onClick={() => setShowNew(false)}>
          <div className="modal" style={{ maxWidth: 500 }} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">Create Diet Plan</h2>
              <button className="modal-close" onClick={() => setShowNew(false)}>✕</button>
            </div>
            <div className="form-group">
              <label className="form-label">Client *</label>
              <select className="form-input" value={newPlan.client} onChange={e => setNewPlan(p => ({ ...p, client: e.target.value }))}>
                <option value="">Select client...</option>
                {allClients.map(c => <option key={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Plan Name *</label>
              <input className="form-input" placeholder="e.g. Weight Loss Plan" value={newPlan.plan}
                onChange={e => setNewPlan(p => ({ ...p, plan: e.target.value }))} />
            </div>
            <div className="form-group">
              <label className="form-label">Daily Calories: {newPlan.calories} kcal</label>
              <input type="range" min={1000} max={3500} step={50} value={newPlan.calories}
                onChange={e => setNewPlan(p => ({ ...p, calories: +e.target.value }))}
                style={{ width: "100%", accentColor: "var(--primary)" }} />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "var(--text-muted)" }}>
                <span>1000</span><span>3500 kcal</span>
              </div>
            </div>
            {MEAL_NAMES.map((name, i) => (
              <div className="form-group" key={i}>
                <label className="form-label">{MEAL_ICONS[i]} {name}</label>
                <input className="form-input" placeholder={`e.g. ${["Oats + Banana", "Dal Rice + Salad", "Grilled Chicken", "Nuts"][i]}`}
                  value={newPlan.meals[i]} onChange={e => {
                    const m = [...newPlan.meals]; m[i] = e.target.value;
                    setNewPlan(p => ({ ...p, meals: m }));
                  }} />
              </div>
            ))}
            <div style={{ display: "flex", gap: 10 }}>
              <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setShowNew(false)}>Cancel</button>
              <button className="btn btn-primary" style={{ flex: 1 }} onClick={handleCreatePlan}>Create Plan</button>
            </div>
          </div>
        </div>
      )}

      {selected && (
        <div className="modal-overlay" onClick={() => { setSelected(null); setEditMeals(null); }}>
          <div className="modal" style={{ maxWidth: 520 }} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div className="avatar" style={{ background: selected.color }}>{selected.avatar}</div>
                <div>
                  <h2 className="modal-title" style={{ fontSize: 16 }}>{selected.client}'s Plan</h2>
                  <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{selected.plan}</div>
                </div>
              </div>
              <button className="modal-close" onClick={() => { setSelected(null); setEditMeals(null); }}>✕</button>
            </div>
            <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
              <div style={{ flex: 1, background: "var(--bg)", borderRadius: 10, padding: 12, textAlign: "center" }}>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 700, color: "var(--primary)" }}>{selected.calories}</div>
                <div style={{ fontSize: 12, color: "var(--text-muted)" }}>kcal / day</div>
              </div>
              <div style={{ flex: 1, background: "var(--bg)", borderRadius: 10, padding: 12, textAlign: "center" }}>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 700, color: "var(--accent2)" }}>Week {selected.week}</div>
                <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Current week</div>
              </div>
              <div style={{ flex: 1, background: "var(--bg)", borderRadius: 10, padding: 12, textAlign: "center" }}>
                <span className={`badge badge-${selected.status.toLowerCase()}`}>{selected.status}</span>
                <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 4 }}>Status</div>
              </div>
            </div>
            <div style={{ fontWeight: 700, marginBottom: 12 }}>Meal Schedule</div>
            {MEAL_NAMES.map((name, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: i < 3 ? "1px solid var(--border)" : "none" }}>
                <span style={{ fontSize: 22 }}>{MEAL_ICONS[i]}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, color: "var(--text-muted)", fontWeight: 600 }}>{name}</div>
                  {editMeals ? (
                    <input className="form-input" style={{ marginTop: 4, height: 34 }} value={editMeals[i]}
                      onChange={e => { const m = [...editMeals]; m[i] = e.target.value; setEditMeals(m); }} />
                  ) : (
                    <div style={{ fontSize: 14, fontWeight: 500 }}>{selected.meals[i] || "—"}</div>
                  )}
                </div>
              </div>
            ))}
            <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
              {editMeals ? (
                <>
                  <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setEditMeals(null)}>Cancel</button>
                  <button className="btn btn-primary" style={{ flex: 1 }} onClick={handleUpdateMeals}>Save Changes</button>
                </>
              ) : (
                <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => setEditMeals([...selected.meals])}>✏️ Edit Meals</button>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="page-header">
        <div>
          <h1 className="page-title">Diet Plans</h1>
          <p className="page-subtitle">{dietPlans.length} plans · {dietPlans.filter(d => d.status === "Active").length} active</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowNew(true)}>+ New Diet Plan</button>
      </div>

      <div className="grid-auto animate-fade-up">
        {dietPlans.map(plan => (
          <div key={plan.id} className="card" style={{ cursor: "pointer", transition: "var(--transition)" }}
            onClick={() => { setSelected(plan); setEditMeals(null); }}
            onMouseEnter={e => e.currentTarget.style.transform = "translateY(-3px)"}
            onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
          >
            <div className="card-body">
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                <div className="avatar" style={{ background: plan.color, width: 44, height: 44 }}>{plan.avatar}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700 }}>{plan.client}</div>
                  <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{plan.age} yrs old</div>
                </div>
                <span className={`badge badge-${plan.status.toLowerCase()}`}>{plan.status}</span>
              </div>

              <div style={{ background: "var(--bg)", borderRadius: 10, padding: "10px 14px", marginBottom: 12 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: "var(--primary)", marginBottom: 4 }}>{plan.plan}</div>
                <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{plan.calories} kcal/day · Week {plan.week}</div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {plan.meals.slice(0, 3).map((meal, i) => (
                  <div key={i} style={{ display: "flex", gap: 8, alignItems: "center", fontSize: 13 }}>
                    <span>{MEAL_ICONS[i]}</span>
                    <span style={{ color: "var(--text-secondary)", fontSize: 12 }}>{meal || "—"}</span>
                  </div>
                ))}
              </div>

              <div style={{ borderTop: "1px solid var(--border)", marginTop: 12, paddingTop: 10, display: "flex", justifyContent: "space-between", fontSize: 12, color: "var(--text-muted)" }}>
                <span>📅 {plan.startDate}</span>
                <span style={{ color: "var(--primary)", fontWeight: 600 }}>View Plan →</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Diets;
