// src/context/AppContext.js
import React, { createContext, useContext, useState, useEffect } from "react";
import { clients as initialClients, appointments as initialAppointments, messages as initialMessages, stats, dietPlans as initialDietPlans } from "../data/mockData";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [clients, setClients] = useState(initialClients);
  const [appointments, setAppointments] = useState(initialAppointments);
  const [dietPlans, setDietPlans] = useState(initialDietPlans);
  const [msgs, setMsgs] = useState(initialMessages);
  const [notifications, setNotifications] = useState(3);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentDate] = useState(new Date("2024-08-15"));

  const addClient = (client) => {
    const newClient = {
      ...client,
      id: `#${Math.floor(10000 + Math.random() * 90000)}`,
      joinDate: "15 Aug 2024",
      avatar: client.name.split(" ").map(n => n[0]).join("").slice(0, 2),
      color: `hsl(${Math.random() * 360}, 70%, 55%)`,
    };
    setClients(prev => [newClient, ...prev]);
  };

  const updateClientStatus = (id, status) => {
    setClients(prev => prev.map(c => c.id === id ? { ...c, status } : c));
  };

  const deleteClient = (id) => {
    setClients(prev => prev.filter(c => c.id !== id));
  };

  const acceptAppointment = (id) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status: "upcoming" } : a));
    setNotifications(prev => Math.max(0, prev - 1));
  };

  const rejectAppointment = (id) => {
    setAppointments(prev => prev.filter(a => a.id !== id));
  };

  const sendMessage = (to, text) => {
    const newMsg = { id: Date.now(), from: "You", to, text, time: "Just now", unread: false, avatar: "DM", color: "#6C63FF" };
    setMsgs(prev => [newMsg, ...prev]);
  };

  const markMessageRead = (id) => {
    setMsgs(prev => prev.map(m => m.id === id ? { ...m, unread: false } : m));
    setNotifications(prev => Math.max(0, prev - 1));
  };

  const filteredClients = clients.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.id.includes(searchQuery) ||
    c.objective.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const activeClients = clients.filter(c => c.status === "Active").length;

  return (
    <AppContext.Provider value={{
      clients: filteredClients,
      allClients: clients,
      appointments,
      dietPlans,
      msgs,
      notifications,
      searchQuery,
      setSearchQuery,
      currentDate,
      stats: { ...stats, activeClients },
      addClient,
      updateClientStatus,
      deleteClient,
      acceptAppointment,
      rejectAppointment,
      sendMessage,
      markMessageRead,
      setDietPlans,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
