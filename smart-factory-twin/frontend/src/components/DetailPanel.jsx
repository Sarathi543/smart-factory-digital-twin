import React, { useEffect, useState, useCallback } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { fetchHistory } from "../utils/api";

function MiniChart({ data, dataKey, color, unit }) {
  const safeData = Array.isArray(data) ? data : [];
  const formatted = safeData.map((d, i) => ({
    t: i,
    v: typeof d[dataKey] === "number" ? d[dataKey] : 0,
  }));

  return (
    <ResponsiveContainer width="100%" height={90}>
      <LineChart data={formatted} margin={{ top: 4, right: 4, bottom: 0, left: -28 }}>
        <XAxis dataKey="t" hide />
        <YAxis
          tick={{ fontSize: 9, fontFamily: "DM Mono", fill: "var(--text-muted)" }}
          tickLine={false}
          axisLine={false}
          width={32}
        />
        <Tooltip
          contentStyle={{
            background: "var(--brown)",
            border: "none",
            borderRadius: 6,
            fontSize: 11,
            fontFamily: "DM Mono",
            color: "var(--cream)",
            padding: "4px 10px",
          }}
          formatter={(v) => [`${v.toFixed(2)} ${unit}`, ""]}
          labelFormatter={() => ""}
        />
        <Line
          type="monotone"
          dataKey="v"
          stroke={color}
          strokeWidth={1.8}
          dot={false}
          isAnimationActive={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

export default function DetailPanel({ machine }) {
  const [history, setHistory] = useState([]);

  const load = useCallback(async () => {
    if (!machine) return;
    try {
      const data = await fetchHistory(machine.id);
      setHistory(Array.isArray(data) ? data : []);
    } catch (_) {}
  }, [machine]);

  useEffect(() => {
    load();
    const id = setInterval(load, 4000);
    return () => clearInterval(id);
  }, [load]);

  if (!machine) return null;

  const { machineName, id, type, zone, status, health, alert, recommendation } = machine;

  return (
    <div className="detail-panel">
      <div className="detail-header">
        <div>
          <div className="detail-title">{machineName}</div>
          <div className="detail-meta">{id} &middot; {type} &middot; {zone}</div>
        </div>
        <span className={`status-badge badge-${status}`}>{status}</span>
      </div>

      {alert && (
        <div
          style={{
            background: status === "Critical" ? "var(--status-crit-bg)" : "var(--status-warn-bg)",
            border: `1px solid ${status === "Critical" ? "#f5c6c2" : "#ffe082"}`,
            borderRadius: "var(--radius-md)",
            padding: "12px 16px",
            marginBottom: 20,
          }}
        >
          <div style={{ fontWeight: 700, fontSize: 12.5, color: status === "Critical" ? "var(--status-crit)" : "var(--status-warn)", marginBottom: 4 }}>
            {alert}
          </div>
          <div style={{ fontSize: 12, color: "var(--text-secondary)", fontStyle: "italic" }}>
            {recommendation}
          </div>
        </div>
      )}

      <div style={{ marginBottom: 14, display: "flex", gap: 20 }}>
        <div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 9, letterSpacing: 1.5, textTransform: "uppercase", color: "var(--text-muted)", marginBottom: 4 }}>Health Score</div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 32, color: health >= 78 ? "var(--status-ok)" : health >= 60 ? "var(--status-warn)" : "var(--status-crit)" }}>
            {health}%
          </div>
        </div>
      </div>

      <div className="chart-grid">
        <div className="chart-block">
          <div className="chart-block-title">Temperature (C)</div>
          <MiniChart data={history} dataKey="temperature" color="var(--orange)" unit="C" />
        </div>
        <div className="chart-block">
          <div className="chart-block-title">Vibration (g)</div>
          <MiniChart data={history} dataKey="vibration" color="var(--brown-light)" unit="g" />
        </div>
        <div className="chart-block">
          <div className="chart-block-title">Power (kW)</div>
          <MiniChart data={history} dataKey="power" color="#4A7C59" unit="kW" />
        </div>
      </div>
    </div>
  );
}
