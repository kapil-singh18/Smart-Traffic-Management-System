import React from "react";
import { Settings, Users } from "lucide-react";
import "./App.css";

const Header = () => {
  return (
    <header className="header">
      {/* Left Section */}
      <div className="header-left">
        <div className="logo">
          <span>⚡</span>
        </div>
        <div>
          <h1 className="title">AI Traffic Management System</h1>
          <p className="subtitle">Real-time urban traffic optimization</p>
        </div>
      </div>

      {/* Right Section */}
      <div className="header-right">
        <span className="status">
          <span className="status-dot"></span>
          System Online
        </span>

        <span className="info">
          <span className="icon">↗</span>
          99.7% Uptime
        </span>

        <span className="info">
          <span className="icon">🛡</span>
          5/6 AI Active
        </span>

        <button className="btn">
          <Settings size={16} />
          Settings
        </button>

        <button className="btn">
          <Users size={16} />
          Operators
        </button>
      </div>
    </header>
  );
};

export default Header;
