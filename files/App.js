// src/App.js
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Dashboard from "./pages/Dashboard";
import Clients from "./pages/Clients";
import Appointments from "./pages/Appointments";
import Diets from "./pages/Diets";
import Messages from "./pages/Messages";
import Goals from "./pages/Goals";
import Feedback from "./pages/Feedback";
import Billing from "./pages/Billing";
import Reports from "./pages/Reports";
import "./index.css";

const App = () => {
  return (
    <BrowserRouter>
      <AppProvider>
        <div className="app-shell">
          <Sidebar />
          <div className="main-content">
            <Topbar />
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/clients" element={<Clients />} />
              <Route path="/appointments" element={<Appointments />} />
              <Route path="/diets" element={<Diets />} />
              <Route path="/messages" element={<Messages />} />
              <Route path="/goals" element={<Goals />} />
              <Route path="/feedback" element={<Feedback />} />
              <Route path="/billing" element={<Billing />} />
              <Route path="/reports" element={<Reports />} />
            </Routes>
          </div>
        </div>
      </AppProvider>
    </BrowserRouter>
  );
};

export default App;
