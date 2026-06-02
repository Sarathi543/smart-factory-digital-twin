import React, { useState, useCallback } from "react";
import { usePolling } from "../hooks/usePolling";
import { fetchMachines, fetchSummary } from "../utils/api";
import MachineCard from "../components/MachineCard";
import DetailPanel from "../components/DetailPanel";

export default function Dashboard() {
  const [selected, setSelected] = useState(null);

  const machinesFn = useCallback(() => fetchMachines(), []);
  const summaryFn  = useCallback(() => fetchSummary(), []);

  const { data: machines, loading: mLoading } = usePolling(machinesFn, 4000);
  const { data: summary } = usePolling(summaryFn, 4000);

  // Keep selected in sync with fresh data
  const selectedFresh = machines?.find((m) => m.id === selected?.id) || selected;

  function handleSelect(machine) {
    setSelected((prev) => (prev?.id === machine.id ? null : machine));
  }

  return (
    <>
      <div className="topbar">
        <div>
          <div className="page-title">Dashboard</div>
          <div className="page-subtitle">Real-time factory machine monitoring</div>
        </div>
        <div className="topbar-right">
          <div className="refresh-badge">AUTO REFRESH 4s</div>
        </div>
      </div>

      <div className="content">
        {/* Summary */}
        {summary && (
          <div className="summary-grid">
            <div className="summary-card">
              <div className="card-label">Total Machines</div>
              <div className="card-value orange">{summary.totalMachines}</div>
              <div className="card-desc">Active in production</div>
            </div>
            <div className="summary-card">
              <div className="card-label">Operational</div>
              <div className="card-value ok">{summary.normal}</div>
              <div className="card-desc">Running normally</div>
            </div>
            <div className="summary-card">
              <div className="card-label">Warning</div>
              <div className="card-value warn">{summary.warning}</div>
              <div className="card-desc">Needs attention</div>
            </div>
            <div className="summary-card">
              <div className="card-label">Avg Health</div>
              <div className="card-value orange">{summary.avgHealth}%</div>
              <div className="card-desc">Fleet average score</div>
            </div>
          </div>
        )}

        {/* Machine detail */}
        {selectedFresh && (
          <DetailPanel machine={selectedFresh} />
        )}

        {/* Machine grid */}
        <div className="section-header">
          <div className="section-title">Machine Status</div>
          <div className="section-meta">{machines?.length || 0} units monitored</div>
        </div>

        {mLoading && !machines ? (
          <div className="loader-wrap">
            <div className="live-dot" />
            <div className="loader-text">CONNECTING TO SENSORS...</div>
          </div>
        ) : (
          <div className="machine-grid">
            {(machines || []).map((m) => (
              <MachineCard
                key={m.id}
                machine={m}
                selected={selected?.id === m.id}
                onClick={handleSelect}
              />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
