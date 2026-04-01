import React, { useEffect, useState } from "react";
import { scheduleAPI } from "../services/api";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

function ViewSchedule() {
  const [schedule, setSchedule] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [dayFilter, setDayFilter] = useState("All");
  const [editItem, setEditItem] = useState(null);

  useEffect(() => {
    fetchSchedule();
  }, []);

  const fetchSchedule = async () => {
    try {
      const data = await scheduleAPI.getAllSchedules();
      setSchedule(data);
      setError("");
    } catch (err) {
      setError("Failed to load schedule.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this schedule?")) {
      try {
        await scheduleAPI.deleteSchedule(id);
        setSchedule(schedule.filter((s) => s.id !== id));
        alert("Deleted successfully!");
      } catch (err) {
        alert("Delete failed!");
      }
    }
  };

  const handleEdit = (item) => setEditItem({ ...item });
  const handleEditChange = (e) => setEditItem({ ...editItem, [e.target.name]: e.target.value });

  const handleEditSave = async () => {
    try {
      await scheduleAPI.updateSchedule(editItem.id, editItem);
      setSchedule(schedule.map((s) => (s.id === editItem.id ? editItem : s)));
      setEditItem(null);
      alert("Updated successfully!");
    } catch (err) {
      alert("Update failed!");
    }
  };

  const handleDownloadPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.setTextColor(26, 115, 232);
    doc.text("Smart Classroom Timetable", 14, 20);
    doc.setFontSize(11);
    doc.setTextColor(100);
    doc.text("Generated on: " + new Date().toLocaleDateString(), 14, 28);
    autoTable(doc, {
      startY: 35,
      head: [["Subject", "Teacher", "Room", "Day", "Time"]],
      body: filtered.map((s) => [s.subject, s.teacher, s.room, s.day || "-", s.time]),
      headStyles: { fillColor: [26, 115, 232], textColor: 255, fontStyle: "bold" },
      alternateRowStyles: { fillColor: [240, 245, 255] },
      styles: { fontSize: 11, cellPadding: 6 },
    });
    doc.save("Smart_Classroom_Timetable.pdf");
  };

  const handlePrint = () => {
    window.print();
  };

  const handleExcelExport = () => {
    const headers = ["Subject", "Teacher", "Room", "Day", "Time"];
    const rows = filtered.map((s) => [s.subject, s.teacher, s.room, s.day || "-", s.time]);
    const csvContent = [headers, ...rows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Timetable.csv";
    a.click();
  };

  const days = ["All", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  const filtered = schedule.filter((s) => {
    const matchSearch =
      s.subject?.toLowerCase().includes(search.toLowerCase()) ||
      s.teacher?.toLowerCase().includes(search.toLowerCase()) ||
      s.room?.toLowerCase().includes(search.toLowerCase());
    const matchDay = dayFilter === "All" || s.day === dayFilter;
    return matchSearch && matchDay;
  });

  return (
    <div className="table-container">
      <h2>Class Timetable</h2>

      {/* Search + Buttons Row */}
      <div style={{ display:"flex", gap:"10px", marginBottom:"12px", flexWrap:"wrap" }}>
        <input
          type="text"
          placeholder="Search by subject, teacher, room..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ flex:1, padding:"8px", borderRadius:"6px", border:"1px solid #ccc", fontSize:"14px", minWidth:"200px" }}
        />
        <button onClick={handleDownloadPDF}
          style={{ padding:"8px 16px", backgroundColor:"#1a73e8", color:"white", border:"none", borderRadius:"6px", cursor:"pointer", fontWeight:"500" }}>
          📥 PDF
        </button>
        <button onClick={handleExcelExport}
          style={{ padding:"8px 16px", backgroundColor:"#34a853", color:"white", border:"none", borderRadius:"6px", cursor:"pointer", fontWeight:"500" }}>
          📊 Excel
        </button>
        <button onClick={handlePrint}
          style={{ padding:"8px 16px", backgroundColor:"#666", color:"white", border:"none", borderRadius:"6px", cursor:"pointer", fontWeight:"500" }}>
          🖨️ Print
        </button>
      </div>

      {/* Day Filter */}
      <div style={{ display:"flex", gap:"8px", marginBottom:"16px", flexWrap:"wrap" }}>
        {days.map((day) => (
          <button key={day} onClick={() => setDayFilter(day)}
            style={{ padding:"6px 14px", backgroundColor: dayFilter === day ? "#1a73e8" : "#e8f0fe",
              color: dayFilter === day ? "white" : "#1a73e8", border:"1px solid #1a73e8",
              borderRadius:"20px", cursor:"pointer", fontSize:"13px", fontWeight:"500" }}>
            {day}
          </button>
        ))}
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {loading ? (
        <p>Loading schedule...</p>
      ) : filtered.length === 0 ? (
        <p>No schedule entries found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Subject</th>
              <th>Teacher</th>
              <th>Room</th>
              <th>Day</th>
              <th>Time</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((s, index) => (
              <tr key={index}>
                <td>{s.subject}</td>
                <td>{s.teacher}</td>
                <td>{s.room}</td>
                <td>{s.day || "-"}</td>
                <td>{s.time}</td>
                <td>
                  <button onClick={() => handleEdit(s)}
                    style={{ marginRight:"8px", padding:"4px 12px", backgroundColor:"#4CAF50", color:"white", border:"none", borderRadius:"4px", cursor:"pointer" }}>
                    Edit
                  </button>
                  <button onClick={() => handleDelete(s.id)}
                    style={{ padding:"4px 12px", backgroundColor:"#f44336", color:"white", border:"none", borderRadius:"4px", cursor:"pointer" }}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {editItem && (
        <div style={{ position:"fixed", top:0, left:0, width:"100%", height:"100%", backgroundColor:"rgba(0,0,0,0.5)", display:"flex", justifyContent:"center", alignItems:"center" }}>
          <div style={{ backgroundColor:"white", padding:"30px", borderRadius:"10px", width:"400px" }}>
            <h3>Edit Schedule</h3>
            {["subject","teacher","room","day","time"].map((field) => (
              <div key={field} style={{ marginBottom:"12px" }}>
                <label style={{ display:"block", marginBottom:"4px", textTransform:"capitalize" }}>{field}</label>
                {field === "day" ? (
                  <select name={field} value={editItem[field] || ""} onChange={handleEditChange}
                    style={{ width:"100%", padding:"8px", borderRadius:"6px", border:"1px solid #ccc" }}>
                    <option value="">Select Day</option>
                    {["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"].map(d => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                ) : (
                  <input name={field} value={editItem[field] || ""} onChange={handleEditChange}
                    style={{ width:"100%", padding:"8px", borderRadius:"6px", border:"1px solid #ccc" }} />
                )}
              </div>
            ))}
            <div style={{ display:"flex", gap:"10px", marginTop:"16px" }}>
              <button onClick={handleEditSave} style={{ flex:1, padding:"10px", backgroundColor:"#4CAF50", color:"white", border:"none", borderRadius:"6px", cursor:"pointer", fontSize:"16px" }}>Save</button>
              <button onClick={() => setEditItem(null)} style={{ flex:1, padding:"10px", backgroundColor:"#999", color:"white", border:"none", borderRadius:"6px", cursor:"pointer", fontSize:"16px" }}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ViewSchedule;