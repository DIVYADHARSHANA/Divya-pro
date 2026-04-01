import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [activeTab, setActiveTab] = useState("login");
  const [loginData, setLoginData] = useState({ username: "", password: "" });
  const [registerData, setRegisterData] = useState({ name: "", username: "", email: "", password: "", confirmPassword: "", role: "teacher" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    setError("");
    const users = JSON.parse(localStorage.getItem("registeredUsers") || "[]");
    const defaultUsers = [
      { username: "admin", password: "admin123", role: "admin", name: "Admin User" },
      { username: "teacher", password: "teacher123", role: "teacher", name: "Teacher User" }
    ];
    const allUsers = [...defaultUsers, ...users];
    const found = allUsers.find((u) => u.username === loginData.username && u.password === loginData.password);
    if (found) {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("role", found.role);
      localStorage.setItem("profileName", found.name);
      navigate("/");
    } else {
      setError("Invalid username or password!");
    }
  };

  const handleRegister = () => {
    setError("");
    setSuccess("");
    if (!registerData.name || !registerData.username || !registerData.email || !registerData.password) {
      setError("All fields are required!");
      return;
    }
    if (registerData.password !== registerData.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }
    if (registerData.password.length < 6) {
      setError("Password must be at least 6 characters!");
      return;
    }
    const users = JSON.parse(localStorage.getItem("registeredUsers") || "[]");
    const exists = users.find((u) => u.username === registerData.username);
    if (exists) {
      setError("Username already taken!");
      return;
    }
    users.push(registerData);
    localStorage.setItem("registeredUsers", JSON.stringify(users));
    setSuccess("Registration successful! Please login.");
    setRegisterData({ name: "", username: "", email: "", password: "", confirmPassword: "", role: "teacher" });
    setTimeout(() => { setSuccess(""); setActiveTab("login"); }, 2000);
  };

  const inputStyle = {
    width: "100%", padding: "10px", borderRadius: "6px",
    border: "1px solid #ddd", fontSize: "14px",
    boxSizing: "border-box", marginBottom: "16px"
  };

  const tabBtn = (tab) => ({
    flex: 1, padding: "12px", border: "none", cursor: "pointer",
    backgroundColor: activeTab === tab ? "#1a73e8" : "#f0f2f5",
    color: activeTab === tab ? "white" : "#666",
    fontWeight: activeTab === tab ? "600" : "400",
    fontSize: "15px",
    borderRadius: tab === "login" ? "8px 0 0 8px" : "0 8px 8px 0"
  });

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", backgroundColor: "#f0f2f5" }}>
      <div style={{ backgroundColor: "white", padding: "40px", borderRadius: "12px", boxShadow: "0 4px 20px rgba(0,0,0,0.1)", width: "420px" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "24px" }}>
          <div style={{ fontSize: "48px" }}>🏫</div>
          <h2 style={{ margin: "8px 0 4px", color: "#1a73e8" }}>Smart Classroom</h2>
          <p style={{ margin: 0, color: "#666", fontSize: "14px" }}>Timetable Management System</p>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", marginBottom: "24px" }}>
          <button style={tabBtn("login")} onClick={() => { setActiveTab("login"); setError(""); }}>🔐 Login</button>
          <button style={tabBtn("register")} onClick={() => { setActiveTab("register"); setError(""); }}>📝 Register</button>
        </div>

        {/* Messages */}
        {error && <div style={{ backgroundColor: "#ffebee", color: "#c62828", padding: "10px", borderRadius: "6px", marginBottom: "16px", textAlign: "center", fontSize: "14px" }}>❌ {error}</div>}
        {success && <div style={{ backgroundColor: "#e8f5e9", color: "#2e7d32", padding: "10px", borderRadius: "6px", marginBottom: "16px", textAlign: "center", fontSize: "14px" }}>✅ {success}</div>}

        {/* Login Form */}
        {activeTab === "login" && (
          <div>
            <label style={{ display: "block", marginBottom: "6px", fontWeight: "500" }}>Username</label>
            <input
              style={inputStyle}
              placeholder="Enter username"
              value={loginData.username}
              onChange={(e) => setLoginData({ ...loginData, username: e.target.value })}
            />
            <label style={{ display: "block", marginBottom: "6px", fontWeight: "500" }}>Password</label>
            <input
              style={inputStyle}
              type="password"
              placeholder="Enter password"
              value={loginData.password}
              onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
              onKeyPress={(e) => e.key === "Enter" && handleLogin()}
            />
            <button onClick={handleLogin}
              style={{ width: "100%", padding: "12px", backgroundColor: "#1a73e8", color: "white", border: "none", borderRadius: "6px", fontSize: "16px", cursor: "pointer", fontWeight: "500", marginBottom: "16px" }}>
              Login →
            </button>
            <div style={{ backgroundColor: "#f8f9fa", padding: "12px", borderRadius: "6px", fontSize: "13px", color: "#555" }}>
              <p style={{ margin: "4px 0" }}><strong>Admin:</strong> admin / admin123</p>
              <p style={{ margin: "4px 0" }}><strong>Teacher:</strong> teacher / teacher123</p>
            </div>
          </div>
        )}

        {/* Register Form */}
        {activeTab === "register" && (
          <div>
            <label style={{ display: "block", marginBottom: "6px", fontWeight: "500" }}>Full Name</label>
            <input
              style={inputStyle}
              placeholder="Enter your full name"
              value={registerData.name}
              onChange={(e) => setRegisterData({ ...registerData, name: e.target.value })}
            />
            <label style={{ display: "block", marginBottom: "6px", fontWeight: "500" }}>Username</label>
            <input
              style={inputStyle}
              placeholder="Choose a username"
              value={registerData.username}
              onChange={(e) => setRegisterData({ ...registerData, username: e.target.value })}
            />
            <label style={{ display: "block", marginBottom: "6px", fontWeight: "500" }}>Email</label>
            <input
              style={inputStyle}
              type="email"
              placeholder="Enter your email"
              value={registerData.email}
              onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
            />
            <label style={{ display: "block", marginBottom: "6px", fontWeight: "500" }}>Role</label>
            <select
              style={inputStyle}
              value={registerData.role}
              onChange={(e) => setRegisterData({ ...registerData, role: e.target.value })}>
              <option value="teacher">Teacher</option>
              <option value="admin">Admin</option>
            </select>
            <label style={{ display: "block", marginBottom: "6px", fontWeight: "500" }}>Password</label>
            <input
              style={inputStyle}
              type="password"
              placeholder="Min 6 characters"
              value={registerData.password}
              onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
            />
            <label style={{ display: "block", marginBottom: "6px", fontWeight: "500" }}>Confirm Password</label>
            <input
              style={inputStyle}
              type="password"
              placeholder="Confirm your password"
              value={registerData.confirmPassword}
              onChange={(e) => setRegisterData({ ...registerData, confirmPassword: e.target.value })}
            />
            <button onClick={handleRegister}
              style={{ width: "100%", padding: "12px", backgroundColor: "#34a853", color: "white", border: "none", borderRadius: "6px", fontSize: "16px", cursor: "pointer", fontWeight: "500" }}>
              Register ✓
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Login;