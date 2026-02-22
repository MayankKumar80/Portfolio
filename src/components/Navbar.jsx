import React from "react";
import { Link } from "react-router-dom";
import pfp from "../assets/my-pfp.jpeg";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <img src={pfp} alt="Mayank profile" className="pfp" />
        <h2>Mayank.dev</h2>
      </div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </nav>
  );
}