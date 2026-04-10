// src/pages/Feedback.jsx
import React, { useState } from "react";
import Toast from "../components/Toast.jsx";

const feedbacks = [
  { client: "Amit Upadhyay", rating: 5, text: "The diet plan really helped me gain energy. Feeling much better!", date: "10 Aug 2024", avatar: "AU", color: "#43B89C" },
  { client: "Vedika Gaur", rating: 4, text: "Great guidance on managing diabetes through diet. Very professional!", date: "09 Aug 2024", avatar: "VG", color: "#F7B731" },
  { client: "Pooja Jain", rating: 5, text: "Lost 3 kgs in 4 weeks! The meal plan was easy to follow.", date: "08 Aug 2024", avatar: "PJ2", color: "#FC5C7D" },
  { client: "Peter Jonson", rating: 4, text: "Very knowledgeable and approachable. The customized plan works perfectly.", date: "07 Aug 2024", avatar: "PJ", color: "#6C63FF" },
];

const Stars = ({ n }) => Array.from({ length: 5 }, (_, i) => (
  <span key={i} style={{ color: i < n ? "#F59E0B" : "#E5E7EB", fontSize: 18 }}>★</span>
));

const Feedback = () => {
  const [toast, setToast] = useState(null);
  const avg = (feedbacks.reduce((a, f) => a + f.rating, 0) / feedbacks.length).toFixed(1);

  return (
    <div className="page-container">
      {toast && <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
      <div className="page-header">
        <div>
          <h1 className="page-title">Client Feedback</h1>
          <p className="page-subtitle">Average rating: {avg}/5 · {feedbacks.length} reviews</p>
        </div>
      </div>
      <div style={{ background: "linear-gradient(135deg, #6C63FF, #3D35C8)", borderRadius: "var(--radius-lg)", padding: "24px 32px", marginBottom: 24, display: "flex", alignItems: "center", gap: 32 }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 48, fontWeight: 700, color: "white" }}>{avg}</div>
          <Stars n={Math.round(avg)} />
          <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 13, marginTop: 4 }}>Overall Rating</div>
        </div>
        <div style={{ flex: 1 }}>
          {[5,4,3,2,1].map(s => {
            const count = feedbacks.filter(f => f.rating === s).length;
            return (
              <div key={s} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                <span style={{ color: "rgba(255,255,255,0.8)", fontSize: 13, width: 20 }}>{s}★</span>
                <div style={{ flex: 1, background: "rgba(255,255,255,0.2)", borderRadius: 999, height: 8 }}>
                  <div style={{ height: "100%", borderRadius: 999, background: "#C8F135", width: `${(count / feedbacks.length) * 100}%` }} />
                </div>
                <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, width: 16 }}>{count}</span>
              </div>
            );
          })}
        </div>
      </div>
      <div className="grid-2 animate-fade-up">
        {feedbacks.map((f, i) => (
          <div key={i} className="card">
            <div className="card-body">
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                <div className="avatar" style={{ background: f.color }}>{f.avatar}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700 }}>{f.client}</div>
                  <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{f.date}</div>
                </div>
                <Stars n={f.rating} />
              </div>
              <p style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.5, fontStyle: "italic" }}>"{f.text}"</p>
              <button className="btn btn-sm btn-secondary" style={{ marginTop: 12 }} onClick={() => setToast({ msg: "Reply sent!", type: "success" })}>Reply</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Feedback;
