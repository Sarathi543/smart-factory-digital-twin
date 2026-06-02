import React, { useCallback } from "react";
import {
  LineChart, Line, XAxis, YAxis, Tooltip,
  ResponsiveContainer, BarChart, Bar, Legend,
} from "recharts";
import { usePolling } from "../hooks/usePolling";
import { fetchMachines } from "../utils/api";

const COLORS = ["#C4622D", "#8A6552", "#4A7C59", "#5C3D2E", "#D97A45", "#A67C00"];

const tooltipStyle = {
  background: "var(--brown)",
  border: "none",
  borderRadius: 6,
  fontSize: 11,
  fontFamily: "DM Mono",
  color: "var(--cream)",
};

export default function AnalyticsPage() {
  const machinesFn = useCallback(() => fetchMachines(), []);
  const { data: machines } = usePolling(machinesFn, 4000);

  const healthData = (machines || []).map((m) => ({
    name: m.id,
    Health: m.health,
    Power: m.power,
  }));

  const sensorData = (machines || []).map((m) => ({
    name: m.id,
    Temp: m.temperature,
    Vibration: +(m.vibration * 10).toFixed(1), // scale for visibility
    Power: m.power,
  }));

  return (
    <>
      <div className="topbar">
        <div>
          <div className="page-title">Analytics</div>
          <div className="page-subtitle">Cross-machine sensor comparison and fleet overview</div>
        </div>
      </div>

      <div className="content">
        {/* Health bar chart */}
        <div
          style={{
            background: "#fff",
            border: "1px solid var(--cream-border)",
            borderRadius: "var(--radius-lg)",
            padding: "22px 24px",
            boxShadow: "var(--shadow-card)",
            marginBottom: 20,
          }}
        >
          <div className="section-header">
            <div className="section-title">Health Score by Machine</div>
            <div className="section-meta">Current snapshot</div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={healthData} margin={{ top: 4, right: 8, bottom: 0, left: -16 }}>
              <XAxis dataKey="name" tick={{ fontSize: 10, fontFamily: "DM Mono", fill: "var(--text-muted)" }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 10, fontFamily: "DM Mono", fill: "var(--text-muted)" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="Health" fill="var(--orange)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Sensor comparison */}
        <div
          style={{
            background: "#fff",
            border: "1px solid var(--cream-border)",
            borderRadius: "var(--radius-lg)",
            padding: "22px 24px",
            boxShadow: "var(--shadow-card)",
            marginBottom: 20,
          }}
        >
          <div className="section-header">
            <div className="section-title">Sensor Comparison</div>
            <div className="section-meta">Temp / Vibration (x10) / Power across fleet</div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={sensorData} margin={{ top: 4, right: 8, bottom: 0, left: -16 }}>
              <XAxis dataKey="name" tick={{ fontSize: 10, fontFamily: "DM Mono", fill: "var(--text-muted)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fontFamily: "DM Mono", fill: "var(--text-muted)" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontFamily: "DM Mono", fontSize: 10, color: "var(--text-muted)" }} />
              <Line type="monotone" dataKey="Temp" stroke={COLORS[0]} strokeWidth={2} dot={{ r: 4, fill: COLORS[0] }} />
              <Line type="monotone" dataKey="Vibration" stroke={COLORS[1]} strokeWidth={2} dot={{ r: 4, fill: COLORS[1] }} />
              <Line type="monotone" dataKey="Power" stroke={COLORS[2]} strokeWidth={2} dot={{ r: 4, fill: COLORS[2] }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Machine stats table */}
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
            <div className="section-title" style={{ fontSize: 17 }}>Raw Sensor Readings</div>
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid var(--cream-border)" }}>
                {["Machine", "Temp (C)", "Vibration (g)", "Power (kW)", "Health", "Status"].map((h) => (
                  <th key={h} style={{ padding: "10px 16px", textAlign: "left", fontFamily: "var(--font-mono)", fontSize: 9, letterSpacing: 1.5, textTransform: "uppercase", color: "var(--text-muted)", fontWeight: 500 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(machines || []).map((m, i) => (
                <tr key={m.id} style={{ borderBottom: "1px solid var(--cream-border)", background: i % 2 === 0 ? "#fff" : "var(--cream)" }}>
                  <td style={{ padding: "10px 16px", fontSize: 13, fontWeight: 600, color: "var(--text-primary)" }}>{m.machineName}</td>
                  <td style={{ padding: "10px 16px", fontFamily: "var(--font-mono)", fontSize: 12 }}>{m.temperature.toFixed(1)}</td>
                  <td style={{ padding: "10px 16px", fontFamily: "var(--font-mono)", fontSize: 12 }}>{m.vibration.toFixed(2)}</td>
                  <td style={{ padding: "10px 16px", fontFamily: "var(--font-mono)", fontSize: 12 }}>{m.power.toFixed(1)}</td>
                  <td style={{ padding: "10px 16px", fontFamily: "var(--font-mono)", fontSize: 12, color: m.health >= 78 ? "var(--status-ok)" : m.health >= 60 ? "var(--status-warn)" : "var(--status-crit)" }}>{m.health}%</td>
                  <td style={{ padding: "10px 16px" }}><span className={`status-badge badge-${m.status}`}>{m.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
