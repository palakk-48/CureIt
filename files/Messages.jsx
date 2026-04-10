// src/pages/Messages.jsx
import React, { useState, useEffect, useRef } from "react";
import { useApp } from "../context/AppContext";

const Messages = () => {
  const { msgs, markMessageRead, sendMessage } = useApp();
  const [selectedConvo, setSelectedConvo] = useState(null);
  const [reply, setReply] = useState("");
  const [chatHistory, setChatHistory] = useState({});
  const bottomRef = useRef(null);

  useEffect(() => {
    if (selectedConvo) {
      markMessageRead(selectedConvo.id);
      if (!chatHistory[selectedConvo.from]) {
        setChatHistory(prev => ({
          ...prev,
          [selectedConvo.from]: [{ from: selectedConvo.from, text: selectedConvo.text, time: selectedConvo.time }]
        }));
      }
    }
  }, [selectedConvo?.id]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory, selectedConvo]);

  const handleSend = () => {
    if (!reply.trim() || !selectedConvo) return;
    const msg = { from: "You", text: reply, time: "Just now" };
    setChatHistory(prev => ({
      ...prev,
      [selectedConvo.from]: [...(prev[selectedConvo.from] || []), msg]
    }));
    sendMessage(selectedConvo.from, reply);
    setReply("");
  };

  const convo = selectedConvo ? chatHistory[selectedConvo.from] || [] : [];

  return (
    <div className="page-container" style={{ padding: 0, display: "flex", height: "100%" }}>
      {/* Sidebar */}
      <div style={{ width: 320, borderRight: "1px solid var(--border)", background: "white", display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "20px 20px 12px", borderBottom: "1px solid var(--border)" }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18 }}>Messages</h2>
          <div style={{ position: "relative", marginTop: 12 }}>
            <span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", fontSize: 14 }}>🔍</span>
            <input placeholder="Search messages..." style={{
              width: "100%", height: 36, border: "1.5px solid var(--border)", borderRadius: 8, paddingLeft: 32, paddingRight: 12,
              fontFamily: "var(--font-main)", fontSize: 13, outline: "none", background: "var(--bg)"
            }} />
          </div>
        </div>
        <div style={{ flex: 1, overflowY: "auto" }}>
          {msgs.map(m => (
            <div key={m.id} onClick={() => setSelectedConvo(m)}
              style={{
                display: "flex", alignItems: "center", gap: 12, padding: "14px 20px", cursor: "pointer",
                background: selectedConvo?.id === m.id ? "var(--bg)" : "white",
                borderBottom: "1px solid var(--border)", transition: "var(--transition)"
              }}
              onMouseEnter={e => { if (selectedConvo?.id !== m.id) e.currentTarget.style.background = "var(--card-hover)"; }}
              onMouseLeave={e => { if (selectedConvo?.id !== m.id) e.currentTarget.style.background = "white"; }}
            >
              <div className="avatar" style={{ background: m.color, position: "relative", flexShrink: 0 }}>
                {m.avatar}
                {m.unread && <div style={{ position: "absolute", top: -2, right: -2, width: 10, height: 10, background: "var(--primary)", borderRadius: "50%", border: "2px solid white" }} />}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontWeight: m.unread ? 700 : 600, fontSize: 14 }}>{m.from}</span>
                  <span style={{ fontSize: 11, color: "var(--text-muted)" }}>{m.time}</span>
                </div>
                <div style={{ fontSize: 12, color: "var(--text-muted)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", marginTop: 2 }}>{m.text}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat area */}
      {selectedConvo ? (
        <div style={{ flex: 1, display: "flex", flexDirection: "column", background: "var(--bg)" }}>
          {/* Chat header */}
          <div style={{ height: 68, background: "white", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 12, padding: "0 24px" }}>
            <div className="avatar" style={{ background: selectedConvo.color }}>{selectedConvo.avatar}</div>
            <div>
              <div style={{ fontWeight: 700 }}>{selectedConvo.from}</div>
              <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Active client</div>
            </div>
            <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
              <button className="icon-btn">📞</button>
              <button className="icon-btn">📹</button>
              <button className="icon-btn">ℹ️</button>
            </div>
          </div>

          {/* Messages */}
          <div style={{ flex: 1, overflowY: "auto", padding: "20px 24px", display: "flex", flexDirection: "column", gap: 12 }}>
            {convo.map((msg, i) => {
              const isMe = msg.from === "You";
              return (
                <div key={i} style={{ display: "flex", justifyContent: isMe ? "flex-end" : "flex-start" }} className="animate-fade-up">
                  {!isMe && <div className="avatar" style={{ background: selectedConvo.color, marginRight: 8, alignSelf: "flex-end", width: 32, height: 32, fontSize: 11 }}>{selectedConvo.avatar}</div>}
                  <div style={{
                    maxWidth: "60%", padding: "10px 14px", borderRadius: isMe ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                    background: isMe ? "var(--primary)" : "white", color: isMe ? "white" : "var(--text-primary)",
                    fontSize: 14, boxShadow: "var(--shadow)", border: isMe ? "none" : "1px solid var(--border)"
                  }}>
                    {msg.text}
                    <div style={{ fontSize: 10, marginTop: 4, opacity: 0.6, textAlign: "right" }}>{msg.time}</div>
                  </div>
                </div>
              );
            })}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div style={{ background: "white", borderTop: "1px solid var(--border)", padding: "14px 24px", display: "flex", gap: 12, alignItems: "center" }}>
            <input
              placeholder={`Message ${selectedConvo.from}...`}
              value={reply}
              onChange={e => setReply(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleSend()}
              style={{
                flex: 1, height: 44, border: "1.5px solid var(--border)", borderRadius: 12, padding: "0 16px",
                fontFamily: "var(--font-main)", fontSize: 14, outline: "none", transition: "var(--transition)"
              }}
            />
            <button className="btn btn-primary" style={{ height: 44, paddingRight: 20 }} onClick={handleSend}>Send ➤</button>
          </div>
        </div>
      ) : (
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 12, color: "var(--text-muted)" }}>
          <div style={{ fontSize: 60 }}>💬</div>
          <div style={{ fontWeight: 700, fontSize: 18, color: "var(--text-secondary)" }}>Select a conversation</div>
          <div style={{ fontSize: 14 }}>Choose a client message to start chatting</div>
        </div>
      )}
    </div>
  );
};

export default Messages;
