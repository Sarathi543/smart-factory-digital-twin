import React, { useCallback } from "react";
import { usePolling } from "../hooks/usePolling";
import { fetchMachines } from "../utils/api";

const ZONES = ["Zone 1", "Zone 2", "Zone 3"];

export default function FloorPage() {
  const machinesFn = useCallback(() => fetchMachines(), []);
  const { data: machines } = usePolling(machinesFn, 4000);

  const byZone = (zone) => (machines || []).filter((m) => m.zone === zone);

  return (
    <>
      <div className="topbar">
        <div>
          <div className="page-title">Factory Floor</div>
          <div className="page-subtitle">Zone-by-zone machine layout and health overview</div>
        </div>
      </div>

      <div className="content">
        <div className="floor-map">
          <div className="section-header">
            <div className="section-title">Floor Layout</div>
            <div className="section-meta">3 zones &middot; 6 machines</div>
          </div>

          <div className="floor-grid">
            {ZONES.map((zone) => (
              <div key={zone} className="floor-zone">
                <div className="floor-zone-label">{zone}</div>
                {byZone(zone).map((m) => (
                  <div key={m.id} className={`floor-machine-node status-${m.status}`}>
                    <span className={`node-dot dot-${m.status}`} />
                    <span className="node-name">{m.machineName}</span>
                    <span className="node-health">{m.health}%</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Zone summary table */}
        <div
          style={{
            background: "#fff",
            border: "1px solid var(--cream-border)",
            borderRadius: "var(--radius-lg)",
            overflow: "hidden",
            boxShadow: "var(--shadow-card)",
          }}
        >
          <div style={{ padding: "16px 22px", borderBottom: "1px solid var(--cream-border)", background: "var(--cream)" }}>
            <div className="section-title" style={{ fontSize: 17 }}>Zone Summary</div>
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid var(--cream-border)" }}>
                {["Zone", "Machine", "Type", "Temp (C)", "Vibr (g)", "Power (kW)", "Health", "Status"].map((h) => (
                  <th
                    key={h}
                    style={{
                      padding: "10px 16px",
                      textAlign: "left",
                      fontFamily: "var(--font-mono)",
                      fontSize: 9,
                      letterSpacing: 1.5,
                      textTransform: "uppercase",
                      color: "var(--text-muted)",
                      fontWeight: 500,
                    }}
                  >{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(machines || []).map((m, i) => (
                <tr
                  key={m.id}
                  style={{
                    borderBottom: "1px solid var(--cream-border)",
                    background: i % 2 === 0 ? "#fff" : "var(--cream)",
                  }}
                >
                  <td style={{ padding: "10px 16px", fontSize: 12, color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>{m.zone}</td>
                  <td style={{ padding: "10px 16px", fontSize: 13, fontWeight: 600, color: "var(--text-primary)" }}>{m.machineName}</td>
                  <td style={{ padding: "10px 16px", fontSize: 12, color: "var(--text-muted)" }}>{m.type}</td>
                  <td style={{ padding: "10px 16px", fontSize: 12, fontFamily: "var(--font-mono)" }}>{m.temperature.toFixed(1)}</td>
                  <td style={{ padding: "10px 16px", fontSize: 12, fontFamily: "var(--font-mono)" }}>{m.vibration.toFixed(2)}</td>
                  <td style={{ padding: "10px 16px", fontSize: 12, fontFamily: "var(--font-mono)" }}>{m.power.toFixed(1)}</td>
                  <td style={{ padding: "10px 16px", fontSize: 12, fontFamily: "var(--font-mono)", color: m.health >= 78 ? "var(--status-ok)" : m.health >= 60 ? "var(--status-warn)" : "var(--status-crit)" }}>
                    {m.health}%
                  </td>
                  <td style={{ padding: "10px 16px" }}>
                    <span className={`status-badge badge-${m.status}`}>{m.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
