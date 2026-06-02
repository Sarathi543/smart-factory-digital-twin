import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import FloorPage from "./pages/FloorPage";
import AlertsPage from "./pages/AlertsPage";
import AnalyticsPage from "./pages/AnalyticsPage";

const PAGES = {
  dashboard: Dashboard,
  floor:     FloorPage,
  alerts:    AlertsPage,
  analytics: AnalyticsPage,
};

export default function App() {
  const [page, setPage] = useState("dashboard");
  const Page = PAGES[page] || Dashboard;

  return (
    <div className="layout">
      <Sidebar active={page} onNavigate={setPage} />
      <main className="main">
        <Page />
      </main>
    </div>
  );
}
