import React from "react";

export default function Navbar() {
  return (
    <nav>
      <h1>PowerFit</h1>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#services">Services</a>
        <a href="#plans">Plans</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
}