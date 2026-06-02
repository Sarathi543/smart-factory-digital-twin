const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// --- Machine definitions ---
const MACHINES = [
  { id: "M001", name: "CNC Lathe Unit A", type: "CNC", zone: "Zone 1" },
  { id: "M002", name: "Hydraulic Press B", type: "Press", zone: "Zone 1" },
  { id: "M003", name: "Conveyor System C", type: "Conveyor", zone: "Zone 2" },
  { id: "M004", name: "Welding Station D", type: "Welder", zone: "Zone 2" },
  { id: "M005", name: "Assembly Robot E", type: "Robot", zone: "Zone 3" },
  { id: "M006", name: "Cooling Unit F", type: "Cooling", zone: "Zone 3" },
];

// In-memory history store (last 50 readings per machine)
const history = {};
MACHINES.forEach((m) => { history[m.id] = []; });

// --- Simulation helpers ---
function clamp(val, min, max) {
  return Math.min(Math.max(val, min), max);
}

function noise(base, spread) {
  return +(base + (Math.random() - 0.5) * spread * 2).toFixed(2);
}

// Base sensor profiles per machine type
const PROFILES = {
  CNC:      { tempBase: 72,  vibBase: 3.2, powerBase: 18 },
  Press:    { tempBase: 58,  vibBase: 5.8, powerBase: 32 },
  Conveyor: { tempBase: 44,  vibBase: 1.5, powerBase: 12 },
  Welder:   { tempBase: 310, vibBase: 4.1, powerBase: 45 },
  Robot:    { tempBase: 55,  vibBase: 2.2, powerBase: 22 },
  Cooling:  { tempBase: 18,  vibBase: 0.8, powerBase: 8  },
};

// Persistent fault injection state per machine
const faultState = {};
MACHINES.forEach((m) => {
  faultState[m.id] = { active: false, counter: 0, threshold: 80 + Math.floor(Math.random() * 40) };
});

function generateReading(machine) {
  const p = PROFILES[machine.type];
  const fs = faultState[machine.id];

  fs.counter++;
  if (!fs.active && fs.counter >= fs.threshold) {
    fs.active = true;
    fs.counter = 0;
    fs.threshold = 80 + Math.floor(Math.random() * 60);
  }
  if (fs.active && fs.counter >= 15) {
    fs.active = false;
    fs.counter = 0;
    fs.threshold = 80 + Math.floor(Math.random() * 60);
  }

  const faultMult = fs.active ? 1.35 : 1.0;

  const temperature = clamp(noise(p.tempBase * faultMult, 4), 0, 500);
  const vibration   = clamp(noise(p.vibBase * faultMult, 0.8), 0, 20);
  const power       = clamp(noise(p.powerBase * faultMult, 3), 0, 100);

  // Health score: degrades with temp/vib/power anomaly
  const tempScore  = 100 - clamp(((temperature - p.tempBase) / p.tempBase) * 120, 0, 60);
  const vibScore   = 100 - clamp(((vibration - p.vibBase) / p.vibBase) * 120, 0, 60);
  const powerScore = 100 - clamp(((power - p.powerBase) / p.powerBase) * 120, 0, 40);
  const health     = +((tempScore * 0.35 + vibScore * 0.4 + powerScore * 0.25)).toFixed(1);

  let status = "Normal";
  if (health < 60) status = "Critical";
  else if (health < 78) status = "Warning";

  let alert = null;
  let recommendation = null;
  if (status === "Critical") {
    alert = "Sensor anomaly detected. Immediate inspection required.";
    recommendation = "Halt operation and schedule emergency maintenance.";
  } else if (status === "Warning") {
    alert = "Elevated readings outside normal range.";
    recommendation = "Schedule preventive maintenance within 24 hours.";
  }

  return {
    machineId: machine.id,
    machineName: machine.name,
    type: machine.type,
    zone: machine.zone,
    timestamp: new Date().toISOString(),
    temperature,
    vibration,
    power,
    health,
    status,
    alert,
    recommendation,
  };
}

// --- Routes ---

// Get all machines with their latest sensor snapshot
app.get("/api/machines", (req, res) => {
  const snapshot = MACHINES.map((m) => {
    const reading = generateReading(m);
    history[m.id].push(reading);
    if (history[m.id].length > 50) history[m.id].shift();
    return reading;
  });
  res.json(snapshot);
});

// Get history for a specific machine
app.get("/api/machines/:id/history", (req, res) => {
  const { id } = req.params;
  const data = history[id];
  if (!data) return res.status(404).json({ error: "Machine not found" });
  res.json(data);
});

// Get active alerts across all machines
app.get("/api/alerts", (req, res) => {
  const alerts = [];
  MACHINES.forEach((m) => {
    const latest = history[m.id].at(-1);
    if (latest && latest.alert) {
      alerts.push({
        machineId: m.id,
        machineName: m.name,
        zone: m.zone,
        status: latest.status,
        alert: latest.alert,
        recommendation: latest.recommendation,
        timestamp: latest.timestamp,
      });
    }
  });
  res.json(alerts);
});

// Factory summary stats
app.get("/api/summary", (req, res) => {
  const totals = { normal: 0, warning: 0, critical: 0, avgHealth: 0 };
  MACHINES.forEach((m) => {
    const latest = history[m.id].at(-1);
    if (!latest) return;
    if (latest.status === "Normal") totals.normal++;
    else if (latest.status === "Warning") totals.warning++;
    else totals.critical++;
    totals.avgHealth += latest.health;
  });
  totals.avgHealth = +(totals.avgHealth / MACHINES.length).toFixed(1);
  res.json({ totalMachines: MACHINES.length, ...totals });
});

const PORT = 4000;
app.listen(PORT, () => console.log(`Factory Twin backend running on http://localhost:${PORT}`));
