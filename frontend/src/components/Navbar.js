
import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="navbar">
      <Link to="/" className="navbar-link">Home</Link>
      <Link to="/add" className="navbar-link">Add Timetable</Link>
      <Link to="/view" className="navbar-link">View Timetable</Link>
    </div>
  );
}

export default Navbar;