# Smart Factory Digital Twin

A minimal, professional Industry 4.0 dashboard simulating real-time factory machine monitoring.

## Project Structure

```
smart-factory-twin/
├── backend/
│   ├── server.js          # Express API — simulates sensor data
│   └── package.json
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.jsx
│   │   ├── index.js
│   │   ├── index.css
│   │   ├── components/
│   │   │   ├── Sidebar.jsx
│   │   │   ├── MachineCard.jsx
│   │   │   └── DetailPanel.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── FloorPage.jsx
│   │   │   ├── AlertsPage.jsx
│   │   │   └── AnalyticsPage.jsx
│   │   ├── hooks/
│   │   │   └── usePolling.js
│   │   └── utils/
│   │       └── api.js
│   └── package.json
└── README.md
```

## Setup and Run

### Step 1 — Backend

```bash
cd backend
npm install
npm start
```

Backend runs on http://localhost:4000

### Step 2 — Frontend (open a second terminal)

```bash
cd frontend
npm install
npm start
```

Frontend runs on http://localhost:3000

## Features

- Dashboard with live machine health cards
- Click any machine to see historical sensor charts
- Factory Floor zone layout with live status
- Alerts page with critical and warning breakdown
- Analytics page with cross-machine comparisons
- Auto-refreshes every 4 seconds (no WebSockets needed)

## Tech Stack

- Frontend: React, Recharts
- Backend: Node.js, Express
- No database — all simulation is in-memory
