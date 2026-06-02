import React, { useCallback } from "react";
import { usePolling } from "../hooks/usePolling";
import { fetchAlerts } from "../utils/api";

function formatTime(iso) {
  const d = new Date(iso);
  return d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
}

export default function AlertsPage() {
  const alertsFn = useCallback(() => fetchAlerts(), []);
  const { data: alerts } = usePolling(alertsFn, 4000);

  const criticals = (alerts || []).filter((a) => a.status === "Critical");
  const warnings  = (alerts || []).filter((a) => a.status === "Warning");

  return (
    <>
      <div className="topbar">
        <div>
          <div className="page-title">Alerts</div>
          <div className="page-subtitle">Active faults and maintenance recommendations</div>
        </div>
        {alerts && alerts.length > 0 && (
          <span className="alert-count-badge">{alerts.length} active</span>
        )}
      </div>

      <div className="content">
        {/* Critical */}
        <div className="alerts-panel" style={{ marginBottom: 20 }}>
          <div className="alerts-panel-header">
            <div className="alerts-panel-title">Critical</div>
            <span className="alert-count-badge">{criticals.length}</span>
          </div>
          {criticals.length === 0 ? (
            <div className="alert-empty">No critical alerts. All systems stable.</div>
          ) : criticals.map((a) => (
            <div key={a.machineId} className="alert-row">
              <div className="alert-icon icon-critical">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="var(--status-crit)" strokeWidth="1.5">
                  <path d="M8 1L2 13h12L8 1z"/>
                  <path d="M8 6v3M8 11v.5"/>
                </svg>
              </div>
              <div>
                <div className="alert-machine">{a.machineName} &mdash; {a.machineId}</div>
                <div className="alert-message">{a.alert}</div>
                <div className="alert-rec">{a.recommendation}</div>
              </div>
              <div>
                <div className="alert-time">{formatTime(a.timestamp)}</div>
                <div className="alert-zone">{a.zone}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Warning */}
        <div className="alerts-panel">
          <div className="alerts-panel-header">
            <div className="alerts-panel-title">Warnings</div>
            <span
              className="alert-count-badge"
              style={{ background: "var(--status-warn-bg)", color: "var(--status-warn)" }}
            >{warnings.length}</span>
          </div>
          {warnings.length === 0 ? (
            <div className="alert-empty">No warnings at this time.</div>
          ) : warnings.map((a) => (
            <div key={a.machineId} className="alert-row">
              <div className="alert-icon icon-warning">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="var(--status-warn)" strokeWidth="1.5">
                  <path d="M8 1L2 13h12L8 1z"/>
                  <path d="M8 6v3M8 11v.5"/>
                </svg>
              </div>
              <div>
                <div className="alert-machine">{a.machineName} &mdash; {a.machineId}</div>
                <div className="alert-message">{a.alert}</div>
                <div className="alert-rec">{a.recommendation}</div>
              </div>
              <div>
                <div className="alert-time">{formatTime(a.timestamp)}</div>
                <div className="alert-zone">{a.zone}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
