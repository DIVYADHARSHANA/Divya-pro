import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const defaultAvatars = ["👨‍🏫", "👩‍🏫", "👨‍💼", "👩‍💼", "🧑‍💻", "👨‍🎓", "👩‍🎓"];

function Profile() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role") || "admin";
  const savedName = localStorage.getItem("profileName") || (role === "admin" ? "Admin User" : "Teacher User");
  const savedEmail = localStorage.getItem("profileEmail") || (role === "admin" ? "admin@smartclassroom.com" : "teacher@smartclassroom.com");
  const savedAvatar = localStorage.getItem("profileAvatar") || "👨‍🏫";

  const [name, setName] = useState(savedName);
  const [email, setEmail] = useState(savedEmail);
  const [avatar, setAvatar] = useState(savedAvatar);
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [activeTab, setActiveTab] = useState("profile");
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleProfileSave = () => {
    localStorage.setItem("profileName", name);
    localStorage.setItem("profileEmail", email);
    localStorage.setItem("profileAvatar", avatar);
    setSuccessMsg("Profile updated successfully!");
    setErrorMsg("");
    setTimeout(() => setSuccessMsg(""), 3000);
  };

  const handlePasswordChange = () => {
    const currentPass = role === "admin" ? "admin123" : "teacher123";
    if (oldPassword !== currentPass) {
      setErrorMsg("Old password is incorrect!");
      setSuccessMsg("");
      return;
    }
    if (newPassword.length < 6) {
      setErrorMsg("New password must be at least 6 characters!");
      setSuccessMsg("");
      return;
    }
    if (newPassword !== confirmPassword) {
      setErrorMsg("Passwords do not match!");
      setSuccessMsg("");
      return;
    }
    setSuccessMsg("Password changed successfully!");
    setErrorMsg("");
    setOldPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setTimeout(() => setSuccessMsg(""), 3000);
  };

  const cardStyle = {
    backgroundColor: "white",
    borderRadius: "12px",
    boxShadow: "0 2px 12px rgba(0,0,0,0.1)",
    padding: "30px",
    maxWidth: "600px",
    margin: "30px auto"
  };

  const inputStyle = {
    width: "100%",
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ddd",
    fontSize: "14px",
    boxSizing: "border-box",
    marginBottom: "16px"
  };

  const btnPrimary = {
    padding: "10px 24px",
    backgroundColor: "#1a73e8",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "15px",
    fontWeight: "500"
  };

  const tabStyle = (tab) => ({
    padding: "10px 24px",
    border: "none",
    borderBottom: activeTab === tab ? "3px solid #1a73e8" : "3px solid transparent",
    backgroundColor: "transparent",
    cursor: "pointer",
    fontSize: "15px",
    fontWeight: activeTab === tab ? "600" : "400",
    color: activeTab === tab ? "#1a73e8" : "#666"
  });

  return (
    <div style={{ backgroundColor: "#f0f2f5", minHeight: "100vh", padding: "20px" }}>
      <div style={cardStyle}>

        {/* Profile Header */}
        <div style={{ textAlign: "center", marginBottom: "24px" }}>
          <div style={{ fontSize: "72px", marginBottom: "8px" }}>{avatar}</div>
          <h2 style={{ margin: "0", color: "#333" }}>{name}</h2>
          <span style={{ backgroundColor: "#e8f0fe", color: "#1a73e8", padding: "4px 12px", borderRadius: "20px", fontSize: "13px", fontWeight: "500" }}>
            {role.toUpperCase()}
          </span>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", borderBottom: "1px solid #eee", marginBottom: "24px" }}>
          <button style={tabStyle("profile")} onClick={() => setActiveTab("profile")}>👤 Profile</button>
          <button style={tabStyle("password")} onClick={() => setActiveTab("password")}>🔐 Password</button>
          <button style={tabStyle("settings")} onClick={() => setActiveTab("settings")}>⚙️ Settings</button>
        </div>

        {/* Success / Error Messages */}
        {successMsg && (
          <div style={{ backgroundColor: "#e8f5e9", color: "#2e7d32", padding: "10px", borderRadius: "6px", marginBottom: "16px", textAlign: "center" }}>
            ✅ {successMsg}
          </div>
        )}
        {errorMsg && (
          <div style={{ backgroundColor: "#ffebee", color: "#c62828", padding: "10px", borderRadius: "6px", marginBottom: "16px", textAlign: "center" }}>
            ❌ {errorMsg}
          </div>
        )}

        {/* Profile Tab */}
        {activeTab === "profile" && (
          <div>
            <label style={{ display: "block", marginBottom: "6px", fontWeight: "500" }}>Full Name</label>
            <input style={inputStyle} value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your name" />

            <label style={{ display: "block", marginBottom: "6px", fontWeight: "500" }}>Email</label>
            <input style={inputStyle} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" />

            <label style={{ display: "block", marginBottom: "6px", fontWeight: "500" }}>Role</label>
            <input style={{ ...inputStyle, backgroundColor: "#f5f5f5", color: "#999" }} value={role.toUpperCase()} disabled />

            <label style={{ display: "block", marginBottom: "10px", fontWeight: "500" }}>Choose Avatar</label>
            <div style={{ display: "flex", gap: "12px", marginBottom: "20px", flexWrap: "wrap" }}>
              {defaultAvatars.map((a) => (
                <div key={a} onClick={() => setAvatar(a)}
                  style={{ fontSize: "36px", cursor: "pointer", padding: "8px", borderRadius: "8px", border: avatar === a ? "2px solid #1a73e8" : "2px solid transparent", backgroundColor: avatar === a ? "#e8f0fe" : "transparent" }}>
                  {a}
                </div>
              ))}
            </div>

            <button style={btnPrimary} onClick={handleProfileSave}>Save Profile</button>
          </div>
        )}

        {/* Password Tab */}
        {activeTab === "password" && (
          <div>
            <label style={{ display: "block", marginBottom: "6px", fontWeight: "500" }}>Current Password</label>
            <input style={inputStyle} type="password" value={oldPassword} onChange={(e) => setOldPassword(e.target.value)} placeholder="Enter current password" />

            <label style={{ display: "block", marginBottom: "6px", fontWeight: "500" }}>New Password</label>
            <input style={inputStyle} type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="Enter new password" />

            <label style={{ display: "block", marginBottom: "6px", fontWeight: "500" }}>Confirm New Password</label>
            <input style={inputStyle} type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Confirm new password" />

            <button style={btnPrimary} onClick={handlePasswordChange}>Change Password</button>
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === "settings" && (
          <div>
            <h3 style={{ color: "#333", marginBottom: "20px" }}>Account Settings</h3>

            <div style={{ backgroundColor: "#f8f9fa", padding: "16px", borderRadius: "8px", marginBottom: "16px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <p style={{ margin: "0", fontWeight: "500" }}>Account Role</p>
                  <p style={{ margin: "4px 0 0", color: "#666", fontSize: "13px" }}>Your current access level</p>
                </div>
                <span style={{ backgroundColor: "#e8f0fe", color: "#1a73e8", padding: "4px 12px", borderRadius: "20px", fontSize: "13px" }}>{role.toUpperCase()}</span>
              </div>
            </div>

            <div style={{ backgroundColor: "#f8f9fa", padding: "16px", borderRadius: "8px", marginBottom: "16px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <p style={{ margin: "0", fontWeight: "500" }}>Email Notifications</p>
                  <p style={{ margin: "4px 0 0", color: "#666", fontSize: "13px" }}>Timetable change alerts</p>
                </div>
                <span style={{ backgroundColor: "#e8f5e9", color: "#2e7d32", padding: "4px 12px", borderRadius: "20px", fontSize: "13px" }}>Enabled</span>
              </div>
            </div>

            <div style={{ backgroundColor: "#fff3e0", padding: "16px", borderRadius: "8px" }}>
              <p style={{ margin: "0 0 8px", fontWeight: "500", color: "#e65100" }}>⚠️ Danger Zone</p>
              <button
                onClick={() => { localStorage.clear(); navigate("/login"); }}
                style={{ padding: "8px 20px", backgroundColor: "#f44336", color: "white", border: "none", borderRadius: "6px", cursor: "pointer" }}>
                Logout & Clear Data
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Profile;