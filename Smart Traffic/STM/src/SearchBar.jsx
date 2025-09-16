import React from "react";
import { Search } from "lucide-react";
import "./App.css";

const SearchBar = () => {
  return (
    <div className="search-bar">
      <Search size={20} className="search-icon" />
      <input
        type="text"
        placeholder="Search traffic data, intersections, or reports..."
        className="search-input"
      />
    </div>
  );
};

export default SearchBar;
