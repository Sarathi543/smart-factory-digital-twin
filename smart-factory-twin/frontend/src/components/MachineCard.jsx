import React from "react";

function healthColor(h) {
  if (h >= 78) return "var(--status-ok)";
  if (h >= 60) return "var(--status-warn)";
  return "var(--status-crit)";
}

export default function MachineCard({ machine, selected, onClick }) {
  const { id, machineName, zone, type, status, health, temperature, vibration, power } = machine;

  return (
    <div
      className={`machine-card status-${status} ${selected ? "selected" : ""}`}
      onClick={() => onClick(machine)}
    >
      <div className="mc-header">
        <div>
          <div className="mc-id">{id} &middot; {type}</div>
          <div className="mc-name">{machineName}</div>
          <div className="mc-zone">{zone}</div>
        </div>
        <span className={`status-badge badge-${status}`}>{status}</span>
      </div>

      <div className="mc-sensors">
        <div className="sensor-item">
          <div className="sensor-label">Temp</div>
          <div className="sensor-value">
            {temperature.toFixed(1)}<span className="sensor-unit">C</span>
          </div>
        </div>
        <div className="sensor-item">
          <div className="sensor-label">Vibr</div>
          <div className="sensor-value">
            {vibration.toFixed(2)}<span className="sensor-unit">g</span>
          </div>
        </div>
        <div className="sensor-item">
          <div className="sensor-label">Power</div>
          <div className="sensor-value">
            {power.toFixed(1)}<span className="sensor-unit">kW</span>
          </div>
        </div>
      </div>

      <div className="health-row">
        <div className="health-bar-track">
          <div
            className="health-bar-fill"
            style={{ width: `${health}%`, background: healthColor(health) }}
          />
        </div>
        <span className="health-label">{health}%</span>
      </div>
    </div>
  );
}
