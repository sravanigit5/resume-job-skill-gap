import React from "react";
import "../styles/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        AI Resume Builder
      </div>

      <div className="navbar-links">
        <a href="#home">Home</a>
        <a href="#features">Features</a>
        <a href="#how-it-works">How It Works</a>
      </div>

      <button className="get-started-btn">
        Get Started
      </button>
    </nav>
  );
}

export default Navbar;