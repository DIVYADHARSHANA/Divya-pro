import React, { useState } from "react";
import { scheduleAPI } from "../services/api";

const subjectColors = {
  "Mathematics": "#e3f2fd",
  "Science": "#e8f5e9",
  "English": "#fff3e0",
  "History": "#fce4ec",
  "Physics": "#f3e5f5",
  "Chemistry": "#e0f7fa",
  "Biology": "#f1f8e9",
  "Computer Science": "#ede7f6",
};

function AddSchedule() {
  const [data, setData] = useState({
    subject: "",
    teacher: "",
    room: "",
    time: "",
    day: "Monday",
    semester: "Semester 1",
    color: "#e3f2fd"
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const updated = { ...data, [e.target.name]: e.target.value };
    if (e.target.name === "subject") {
      updated.color = subjectColors[e.target.value] || "#e3f2fd";
    }
    setData(updated);
  };

  const submitData = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);
    try {
      await scheduleAPI.addSchedule(data);
      setMessage("Schedule added successfully!");
      setData({ subject: "", teacher: "", room: "", time: "", day: "Monday", semester: "Semester 1", color: "#e3f2fd" });
      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      setError("Failed to add schedule. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: "100%",
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ddd",
    fontSize: "14px",
    boxSizing: "border-box"
  };

  return (
    <div style={{ backgroundColor: "#f0f2f5", minHeight: "100vh", padding: "24px" }}>
      <div style={{ backgroundColor: "white", borderRadius: "12px", padding: "30px", maxWidth: "600px", margin: "0 auto", boxShadow: "0 2px 12px rgba(0,0,0,0.1)" }}>
        <h2 style={{ color: "#1a73e8", marginBottom: "24px" }}>➕ Add Timetable Entry</h2>

        {message && <div style={{ backgroundColor: "#e8f5e9", color: "#2e7d32", padding: "12px", borderRadius: "6px", marginBottom: "16px" }}>✅ {message}</div>}
        {error && <div style={{ backgroundColor: "#ffebee", color: "#c62828", padding: "12px", borderRadius: "6px", marginBottom: "16px" }}>❌ {error}</div>}

        <div style={{ marginBottom: "16px" }}>
          <label style={{ display: "block", marginBottom: "6px", fontWeight: "500" }}>Subject</label>
          <input list="subjects" name="subject" placeholder="Enter or select subject" onChange={handleChange} value={data.subject} style={inputStyle} required />
          <datalist id="subjects">
            {Object.keys(subjectColors).map((s) => <option key={s} value={s} />)}
          </datalist>
        </div>

        <div style={{ marginBottom: "16px" }}>
          <label style={{ display: "block", marginBottom: "6px", fontWeight: "500" }}>Teacher</label>
          <input type="text" name="teacher" placeholder="Enter teacher name" onChange={handleChange} value={data.teacher} style={inputStyle} required />
        </div>

        <div style={{ display: "flex", gap: "16px", marginBottom: "16px" }}>
          <div style={{ flex: 1 }}>
            <label style={{ display: "block", marginBottom: "6px", fontWeight: "500" }}>Day</label>
            <select name="day" value={data.day} onChange={handleChange} style={inputStyle}>
              {["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"].map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
          </div>
          <div style={{ flex: 1 }}>
            <label style={{ display: "block", marginBottom: "6px", fontWeight: "500" }}>Semester</label>
            <select name="semester" value={data.semester} onChange={handleChange} style={inputStyle}>
              {["Semester 1","Semester 2","Semester 3","Semester 4","Semester 5","Semester 6","Semester 7","Semester 8"].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>

        <div style={{ display: "flex", gap: "16px", marginBottom: "16px" }}>
          <div style={{ flex: 1 }}>
            <label style={{ display: "block", marginBottom: "6px", fontWeight: "500" }}>Room Number</label>
            <input type="text" name="room" placeholder="e.g. Room 101" onChange={handleChange} value={data.room} style={inputStyle} required />
          </div>
          <div style={{ flex: 1 }}>
            <label style={{ display: "block", marginBottom: "6px", fontWeight: "500" }}>Time</label>
            <input type="text" name="time" placeholder="e.g. 9:00 AM - 10:00 AM" onChange={handleChange} value={data.time} style={inputStyle} required />
          </div>
        </div>

        <div style={{ marginBottom: "20px" }}>
          <label style={{ display: "block", marginBottom: "6px", fontWeight: "500" }}>Color Code</label>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            {["#e3f2fd","#e8f5e9","#fff3e0","#fce4ec","#f3e5f5","#e0f7fa","#f1f8e9","#ede7f6"].map((color) => (
              <div key={color} onClick={() => setData({ ...data, color })}
                style={{ width: "32px", height: "32px", borderRadius: "50%", backgroundColor: color, cursor: "pointer", border: data.color === color ? "3px solid #1a73e8" : "3px solid transparent" }} />
            ))}
          </div>
        </div>

        {/* Preview */}
        {data.subject && (
          <div style={{ backgroundColor: data.color, borderRadius: "8px", padding: "12px", marginBottom: "20px", borderLeft: "4px solid #1a73e8" }}>
            <strong>{data.subject}</strong> | {data.teacher} | {data.room} | {data.time}
            <br />
            <small>{data.day} • {data.semester}</small>
          </div>
        )}

        <button onClick={submitData} disabled={loading}
          style={{ width: "100%", padding: "12px", backgroundColor: "#1a73e8", color: "white", border: "none", borderRadius: "6px", fontSize: "16px", cursor: "pointer", fontWeight: "500" }}>
          {loading ? "Adding..." : "➕ Add Schedule"}
        </button>
      </div>
    </div>
  );
}

export default AddSchedule;