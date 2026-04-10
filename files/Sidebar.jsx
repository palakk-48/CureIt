// src/components/Sidebar.jsx
import React from "react";
import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/", icon: "⊞", label: "Dashboard" },
  { to: "/appointments", icon: "📅", label: "Appointments" },
  { to: "/clients", icon: "👥", label: "Clients" },
  { to: "/diets", icon: "🥗", label: "Diet Plans" },
  { to: "/goals", icon: "⚙️", label: "Goals" },
  { to: "/feedback", icon: "😊", label: "Feedback" },
  { to: "/billing", icon: "₹", label: "Billing" },
  { to: "/reports", icon: "⏱", label: "Reports" },
];

const Sidebar = () => (
  <aside className="sidebar">
    <div className="sidebar-logo">N</div>
    <nav className="sidebar-nav">
      {navItems.map(({ to, icon, label }) => (
        <NavLink
          key={to}
          to={to}
          end={to === "/"}
          className={({ isActive }) => `sidebar-item${isActive ? " active" : ""}`}
          title={label}
        >
          <span className="sidebar-icon">{icon}</span>
        </NavLink>
      ))}
    </nav>
  </aside>
);

export default Sidebar;
