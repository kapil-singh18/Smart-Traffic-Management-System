import React from "react";
import { LayoutDashboard, Map, BarChart2, Bell, TrafficCone } from "lucide-react";
import "./App.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <ul className="nav-list">
        <li className="nav-item active">
          <LayoutDashboard size={18} />
          <span>Dashboard</span>
        </li>

        <li className="nav-item">
          <TrafficCone size={18} />
          <span>Signal Control</span>
        </li>

        <li className="nav-item">
          <Map size={18} />
          <span>Map View</span>
        </li>

        <li className="nav-item">
          <BarChart2 size={18} />
          <span>Analytics</span>
        </li>

        <li className="nav-item alert-item">
          <Bell size={18} />
          <span>Alerts</span>
          <span className="badge">4</span>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
