import React from "react";

const NAV = [
  { id: "dashboard", label: "Dashboard" },
  { id: "floor",     label: "Factory Floor" },
  { id: "alerts",    label: "Alerts" },
  { id: "analytics", label: "Analytics" },
];

// Minimal inline SVG icons (no external library needed)
function Icon({ name }) {
  const icons = {
    dashboard: (
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="1" y="1" width="6" height="6" rx="1"/>
        <rect x="9" y="1" width="6" height="6" rx="1"/>
        <rect x="1" y="9" width="6" height="6" rx="1"/>
        <rect x="9" y="9" width="6" height="6" rx="1"/>
      </svg>
    ),
    floor: (
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M1 12L8 4l7 8"/>
        <path d="M3 12h10"/>
        <path d="M5 12V9h2v3M9 12V7h2v5"/>
      </svg>
    ),
    alerts: (
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M8 1L2 13h12L8 1z"/>
        <path d="M8 6v3M8 11v1"/>
      </svg>
    ),
    analytics: (
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polyline points="1,12 5,8 9,10 15,4"/>
        <line x1="1" y1="15" x2="15" y2="15"/>
      </svg>
    ),
  };
  return <span className="nav-icon">{icons[name]}</span>;
}

export default function Sidebar({ active, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-mark">FactoryOS</div>
        <div className="logo-sub">Digital Twin</div>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section-label">Navigation</div>
        {NAV.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${active === item.id ? "active" : ""}`}
            onClick={() => onNavigate(item.id)}
          >
            <Icon name={item.id} />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="live-indicator">
          <span className="live-dot" />
          LIVE — 4s REFRESH
        </div>
      </div>
    </aside>
  );
}
