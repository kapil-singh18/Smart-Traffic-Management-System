import React from "react";
import searchicon from '/seachIcon.png'
import { Search } from "lucide-react";
import Footer from "./Footer";
import Header from "./header";
import Navbar from "./Navbar"
import SearchBar from "./SearchBar";

const intersections = [
  {
    name: "Main St & Broadway",
    emergency: true,
    phase: "NORTH SOUTH",
    vehicles: 45,
    queue: { North: 8, South: 5, East: 6, West: 2 },
    avgTime: "28s",
    improvement: "12%",
    aiActive: true,
  },
  {
    name: "5th Ave & 42nd St",
    emergency: false,
    phase: "NORTH SOUTH",
    vehicles: 33,
    queue: { North: 3, South: 4, East: 6, West: 3 },
    avgTime: "19s",
    improvement: "9%",
    aiActive: true,
  },
  {
    name: "Park Ave & 23rd St",
    emergency: false,
    phase: "PEDESTRIAN",
    vehicles: 18,
    queue: { North: 2, South: 1, East: 2, West: 1 },
    avgTime: "15s",
    improvement: "3%",
    aiActive: true,
    manual: true,
  },
];


function IntersectionCard({ data }) {
  return (
    <div className="intersection-card">
      <div className="card-header">
        <span className="card-title">{data.name}</span>
        {data.aiActive && <span className="ai-status">AI Active</span>}
      </div>
      {data.emergency && (
        <div className="emergency">
          <span>🚨 Emergency vehicle detected - Priority signal active</span>
        </div>
      )}
      <div className="card-body">
        <div className="phase-row">
          <span className="phase-label">Current Phase</span>
          <span className="phase-value">{data.phase}</span>
          <span className="phase-label">Total Vehicles</span>
          <span className="phase-value">{data.vehicles}</span>
        </div>
        <div className="queue-section">
          <span className="queue-title">Queue Lengths by Direction</span>
          <div className="queue-bars">
            {Object.entries(data.queue).map(([dir, val]) => (
              <div key={dir} className="queue-bar-row">
                <span>{dir}</span>
                <div className="bar-bg">
                  <div
                    className="bar-fill"
                    style={{ width: `${val * 10}px` }}
                  ></div>
                </div>
                <span>{val}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="performance-row">
          <span>Performance</span>
          <span>Avg Trip Time: {data.avgTime}</span>
          <span>Improvement: <span className="improvement">{data.improvement}</span></span>
        </div>
        <div className="card-actions">
          <button className={data.aiActive ? "disable-btn" : "enable-btn"}>
            {data.aiActive ? "Disable AI" : "Enable AI"}
          </button>
          {data.manual && <span className="manual-label">Manual</span>}
        </div>
      </div>
    </div>
  );
}

function Dashboard() {
  return (
    <div className="dashboard-root">
      {/* Header */}
      <Header />
      {/* Nav */}
      <Navbar />
      {/* Stats */}
      <section className="dashboard-stats">
        <div className="stats-row">
          <div className="stats-card">
            <div className="stats-title">Active AI Systems</div>
            <div className="stats-value">2/3</div>
            <div className="stats-desc">Intersections under AI control</div>
          </div>
          <div className="stats-card">
            <div className="stats-title">Total Vehicles</div>
            <div className="stats-value">96</div>
            <div className="stats-desc">Currently in system</div>
          </div>
          <div className="stats-card">
            <div className="stats-title">Avg Improvement</div>
            <div className="stats-value improvement">7.7%</div>
            <div className="stats-desc">Commute time reduction</div>
          </div>
          <div className="stats-card">
            <div className="stats-title">System Status</div>
            <div className="stats-value">🟢 Operational</div>
            <div className="stats-desc">All systems online</div>
          </div>
        </div>
        <div className="stats-improvement">11.2% avg improvement</div>
      </section>
      {/* Search */}
      <SearchBar />
      {/* Cards Grid */}
      <div className="dashboard-cards">
        {[1, 2, 3].map((row) => (
          <div className="cards-row" key={row}>
            {intersections.map((data, idx) => (
              <IntersectionCard data={data} key={idx + row * 10} />
            ))}
          </div>
        ))}
      </div>
      {/* Footer */}
      <footer className="dashboard-footer">
        <span>
          © 2024 AI Traffic Management System · Prototype Implementation
        </span>
        <span>
          Last updated: 23:04:41 | <span className="footer-status">All systems operational</span>
        </span>
      </footer>
    </div>
  );
}

export default Dashboard;