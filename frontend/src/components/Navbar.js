import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <nav style={{ backgroundColor:"#1a73e8", padding:"0 24px", display:"flex", alignItems:"center", justifyContent:"space-between", height:"56px", boxShadow:"0 2px 8px rgba(0,0,0,0.15)" }}>
      <div style={{ display:"flex", alignItems:"center", gap:"8px" }}>
        <span style={{ fontSize:"20px" }}>🏫</span>
        <span style={{ color:"white", fontWeight:"700", fontSize:"16px" }}>Smart Classroom</span>
      </div>

      <div style={{ display:"flex", alignItems:"center", gap:"4px" }}>
        <Link to="/" style={{ color:"white", textDecoration:"none", padding:"8px 12px", borderRadius:"6px", fontSize:"13px" }}>🏠 Home</Link>
        <Link to="/add" style={{ color:"white", textDecoration:"none", padding:"8px 12px", borderRadius:"6px", fontSize:"13px" }}>➕ Add</Link>
        <Link to="/view" style={{ color:"white", textDecoration:"none", padding:"8px 12px", borderRadius:"6px", fontSize:"13px" }}>📋 View</Link>
        <Link to="/attendance" style={{ color:"white", textDecoration:"none", padding:"8px 12px", borderRadius:"6px", fontSize:"13px" }}>✅ Attendance</Link>
        <Link to="/profile" style={{ color:"white", textDecoration:"none", padding:"8px 12px", borderRadius:"6px", fontSize:"13px" }}>👤 Profile</Link>
        <Link to="/smart" style={{ color:"white", textDecoration:"none", padding:"8px 12px", borderRadius:"6px", fontSize:"13px" }}>🏫 Smart</Link>
        <Link to="/notifications" style={{ color:"white", textDecoration:"none", padding:"8px 12px", borderRadius:"6px", fontSize:"13px" }}>🔔 Alerts</Link>
        <Link to="/reports" style={{ color:"white", textDecoration:"none", padding:"8px 12px", borderRadius:"6px", fontSize:"13px" }}>📊 Reports</Link>
        <Link to="/files" style={{ color:"white", textDecoration:"none", padding:"8px 12px", borderRadius:"6px", fontSize:"13px" }}>📁 Files</Link>
        <Link to="/smartfeatures" style={{ color:"white", textDecoration:"none", padding:"8px 12px", borderRadius:"6px", fontSize:"13px" }}>🤖 AI</Link>
        <button onClick={handleLogout} style={{ backgroundColor:"rgba(255,255,255,0.2)", color:"white", border:"none", padding:"8px 14px", borderRadius:"6px", cursor:"pointer", fontSize:"13px", marginLeft:"8px" }}>Logout</button>
      </div>
    </nav>
  );
}

export default Navbar;