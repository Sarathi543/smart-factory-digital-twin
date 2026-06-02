const BASE = "http://localhost:4000/api";

export async function fetchMachines() {
  const res = await fetch(`${BASE}/machines`);
  return res.json();
}

export async function fetchHistory(machineId) {
  const res = await fetch(`${BASE}/machines/${machineId}/history`);
  return res.json();
}

export async function fetchAlerts() {
  const res = await fetch(`${BASE}/alerts`);
  return res.json();
}

export async function fetchSummary() {
  const res = await fetch(`${BASE}/summary`);
  return res.json();
}
