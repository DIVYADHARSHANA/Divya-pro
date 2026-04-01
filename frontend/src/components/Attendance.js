import React, { useState, useEffect, useRef } from "react";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function Attendance() {
  const [activeTab, setActiveTab] = useState("mark");
  const [students, setStudents] = useState(() => {
    const s = localStorage.getItem("students");
    return s ? JSON.parse(s) : [
      { id:1, name:"Arun Kumar", rollNo:"CS001", department:"Computer Science", semester:"Semester 1" },
      { id:2, name:"Priya Devi", rollNo:"CS002", department:"Computer Science", semester:"Semester 1" },
      { id:3, name:"Ravi Raja", rollNo:"EC001", department:"Electronics", semester:"Semester 2" },
    ];
  });
  const [attendance, setAttendance] = useState(() => {
    const a = localStorage.getItem("attendance");
    return a ? JSON.parse(a) : [];
  });
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0]);
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedSemester, setSelectedSemester] = useState("Semester 1");
  const [attendanceMarks, setAttendanceMarks] = useState({});
  const [qrStudent, setQrStudent] = useState(null);
  const [qrScanned, setQrScanned] = useState([]);
  const [reportFilter, setReportFilter] = useState({ student:"All", subject:"All", month:"All" });
  const [showSuccess, setShowSuccess] = useState("");
  const subjects = JSON.parse(localStorage.getItem("subjects") || "[]");

  useEffect(() => { localStorage.setItem("attendance", JSON.stringify(attendance)); }, [attendance]);

  const filteredStudents = students.filter((s) => s.semester === selectedSemester);

  const toggleMark = (studentId) => {
    setAttendanceMarks((prev) => ({
      ...prev,
      [studentId]: prev[studentId] === "Present" ? "Absent" : prev[studentId] === "Absent" ? "Leave" : "Present"
    }));
  };

  const markAll = (status) => {
    const marks = {};
    filteredStudents.forEach((s) => { marks[s.id] = status; });
    setAttendanceMarks(marks);
  };

  const saveAttendance = () => {
    if (!selectedSubject) { alert("Subject select pannunga!"); return; }
    const existing = attendance.filter((a) => !(a.date === selectedDate && a.subject === selectedSubject && a.semester === selectedSemester));
    const newRecords = filteredStudents.map((s) => ({
      studentId: s.id,
      studentName: s.name,
      rollNo: s.rollNo,
      department: s.department,
      semester: selectedSemester,
      subject: selectedSubject,
      date: selectedDate,
      status: attendanceMarks[s.id] || "Absent",
      markedAt: new Date().toISOString()
    }));
    setAttendance([...existing, ...newRecords]);
    setShowSuccess("Attendance saved successfully! ✅");
    setTimeout(() => setShowSuccess(""), 3000);
  };

  const generateQR = (student) => {
    setQrStudent(student);
  };

  const simulateQRScan = (student) => {
    if (!qrScanned.find((s) => s.id === student.id)) {
      setQrScanned([...qrScanned, { ...student, scannedAt: new Date().toLocaleTimeString() }]);
      setShowSuccess(`${student.name} QR scanned! ✅`);
      setTimeout(() => setShowSuccess(""), 2000);
    }
  };

  const saveQRAttendance = () => {
    if (!selectedSubject) { alert("Subject select pannunga!"); return; }
    const existing = attendance.filter((a) => !(a.date === selectedDate && a.subject === selectedSubject));
    const newRecords = students.map((s) => ({
      studentId: s.id,
      studentName: s.name,
      rollNo: s.rollNo,
      department: s.department,
      semester: s.semester,
      subject: selectedSubject,
      date: selectedDate,
      status: qrScanned.find((q) => q.id === s.id) ? "Present" : "Absent",
      markedAt: new Date().toISOString()
    }));
    setAttendance([...existing, ...newRecords]);
    setQrScanned([]);
    setShowSuccess("QR Attendance saved! ✅");
    setTimeout(() => setShowSuccess(""), 3000);
  };

  const getStudentAttendance = (studentId) => attendance.filter((a) => a.studentId === studentId);

  const getAttendancePercent = (studentId) => {
    const records = getStudentAttendance(studentId);
    if (records.length === 0) return 0;
    const present = records.filter((r) => r.status === "Present").length;
    return Math.round((present / records.length) * 100);
  };

  const filteredReport = attendance.filter((a) => {
    return (reportFilter.student === "All" || a.studentName === reportFilter.student) &&
           (reportFilter.subject === "All" || a.subject === reportFilter.subject);
  });

  const uniqueStudentNames = ["All", ...new Set(attendance.map((a) => a.studentName))];
  const uniqueSubjects = ["All", ...new Set(attendance.map((a) => a.subject))];

  const tabBtn = (tab) => ({
    padding:"10px 16px", border:"none", cursor:"pointer",
    borderBottom: activeTab === tab ? "3px solid #1a73e8" : "3px solid transparent",
    backgroundColor:"transparent", fontWeight: activeTab === tab ? "600" : "400",
    color: activeTab === tab ? "#1a73e8" : "#666", fontSize:"13px"
  });

  const inp = { width:"100%", padding:"8px", borderRadius:"6px", border:"1px solid #ddd", fontSize:"14px", boxSizing:"border-box", marginBottom:"12px" };

  return (
    <div style={{ backgroundColor:"#f0f2f5", minHeight:"100vh", padding:"24px" }}>

      {/* Header */}
      <div style={{ backgroundColor:"#1a73e8", borderRadius:"12px", padding:"24px", color:"white", marginBottom:"24px" }}>
        <h1 style={{ margin:"0 0 8px" }}>📋 Attendance Management</h1>
        <p style={{ margin:0, opacity:0.9 }}>Mark, Track & Report Student Attendance</p>
      </div>

      {/* Success Message */}
      {showSuccess && (
        <div style={{ backgroundColor:"#e8f5e9", color:"#2e7d32", padding:"12px 20px", borderRadius:"8px", marginBottom:"16px", fontWeight:"500", borderLeft:"4px solid #4CAF50" }}>
          {showSuccess}
        </div>
      )}

      {/* Stats */}
      <div style={{ display:"flex", gap:"16px", marginBottom:"24px", flexWrap:"wrap" }}>
        <div style={{ backgroundColor:"#1a73e8", borderRadius:"12px", padding:"20px", color:"white", flex:1, minWidth:"120px", textAlign:"center" }}>
          <div style={{ fontSize:"28px", fontWeight:"700" }}>{students.length}</div>
          <div style={{ fontSize:"12px" }}>Total Students</div>
        </div>
        <div style={{ backgroundColor:"#34a853", borderRadius:"12px", padding:"20px", color:"white", flex:1, minWidth:"120px", textAlign:"center" }}>
          <div style={{ fontSize:"28px", fontWeight:"700" }}>{attendance.filter((a) => a.date === selectedDate && a.status === "Present").length}</div>
          <div style={{ fontSize:"12px" }}>Present Today</div>
        </div>
        <div style={{ backgroundColor:"#ea4335", borderRadius:"12px", padding:"20px", color:"white", flex:1, minWidth:"120px", textAlign:"center" }}>
          <div style={{ fontSize:"28px", fontWeight:"700" }}>{attendance.filter((a) => a.date === selectedDate && a.status === "Absent").length}</div>
          <div style={{ fontSize:"12px" }}>Absent Today</div>
        </div>
        <div style={{ backgroundColor:"#f9ab00", borderRadius:"12px", padding:"20px", color:"white", flex:1, minWidth:"120px", textAlign:"center" }}>
          <div style={{ fontSize:"28px", fontWeight:"700" }}>{attendance.length}</div>
          <div style={{ fontSize:"12px" }}>Total Records</div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ backgroundColor:"white", borderRadius:"12px", boxShadow:"0 2px 8px rgba(0,0,0,0.08)", overflow:"hidden" }}>
        <div style={{ display:"flex", borderBottom:"1px solid #eee", padding:"0 16px", overflowX:"auto" }}>
          <button style={tabBtn("mark")} onClick={() => setActiveTab("mark")}>✅ Mark Attendance</button>
          <button style={tabBtn("qr")} onClick={() => setActiveTab("qr")}>📱 QR Attendance</button>
          <button style={tabBtn("report")} onClick={() => setActiveTab("report")}>📊 Reports</button>
          <button style={tabBtn("history")} onClick={() => setActiveTab("history")}>📅 History</button>
        </div>

        <div style={{ padding:"24px" }}>

          {/* Mark Attendance */}
          {activeTab === "mark" && (
            <div>
              <h3 style={{ marginBottom:"16px" }}>✅ Mark Attendance</h3>
              <div style={{ display:"flex", gap:"12px", marginBottom:"20px", flexWrap:"wrap" }}>
                <div style={{ flex:1, minWidth:"150px" }}>
                  <label style={{ fontSize:"13px", fontWeight:"500", display:"block", marginBottom:"4px" }}>Date</label>
                  <input type="date" style={inp} value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} />
                </div>
                <div style={{ flex:1, minWidth:"150px" }}>
                  <label style={{ fontSize:"13px", fontWeight:"500", display:"block", marginBottom:"4px" }}>Subject</label>
                  <select style={inp} value={selectedSubject} onChange={(e) => setSelectedSubject(e.target.value)}>
                    <option value="">Select Subject</option>
                    {subjects.map((s) => <option key={s.id}>{s.name}</option>)}
                    <option>Mathematics</option>
                    <option>Physics</option>
                    <option>Chemistry</option>
                    <option>Computer Science</option>
                    <option>English</option>
                  </select>
                </div>
                <div style={{ flex:1, minWidth:"150px" }}>
                  <label style={{ fontSize:"13px", fontWeight:"500", display:"block", marginBottom:"4px" }}>Semester</label>
                  <select style={inp} value={selectedSemester} onChange={(e) => setSelectedSemester(e.target.value)}>
                    {["Semester 1","Semester 2","Semester 3","Semester 4","Semester 5","Semester 6","Semester 7","Semester 8"].map((s) => <option key={s}>{s}</option>)}
                  </select>
                </div>
              </div>

              <div style={{ display:"flex", gap:"8px", marginBottom:"16px" }}>
                <button onClick={() => markAll("Present")} style={{ padding:"8px 16px", backgroundColor:"#34a853", color:"white", border:"none", borderRadius:"6px", cursor:"pointer", fontSize:"13px" }}>✅ All Present</button>
                <button onClick={() => markAll("Absent")} style={{ padding:"8px 16px", backgroundColor:"#ea4335", color:"white", border:"none", borderRadius:"6px", cursor:"pointer", fontSize:"13px" }}>❌ All Absent</button>
              </div>

              <table style={{ width:"100%", borderCollapse:"collapse" }}>
                <thead>
                  <tr style={{ backgroundColor:"#f8f9fa" }}>
                    <th style={{ padding:"10px", textAlign:"left", fontSize:"13px" }}>Roll No</th>
                    <th style={{ padding:"10px", textAlign:"left", fontSize:"13px" }}>Name</th>
                    <th style={{ padding:"10px", textAlign:"left", fontSize:"13px" }}>Department</th>
                    <th style={{ padding:"10px", textAlign:"center", fontSize:"13px" }}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.length === 0 ? (
                    <tr><td colSpan="4" style={{ padding:"20px", textAlign:"center", color:"#666" }}>No students in {selectedSemester}!</td></tr>
                  ) : filteredStudents.map((s) => (
                    <tr key={s.id} style={{ borderBottom:"1px solid #f0f0f0" }}>
                      <td style={{ padding:"10px", fontSize:"13px", fontWeight:"500", color:"#1a73e8" }}>{s.rollNo}</td>
                      <td style={{ padding:"10px", fontSize:"13px" }}>{s.name}</td>
                      <td style={{ padding:"10px", fontSize:"13px", color:"#666" }}>{s.department}</td>
                      <td style={{ padding:"10px", textAlign:"center" }}>
                        <button onClick={() => toggleMark(s.id)}
                          style={{ padding:"6px 20px", borderRadius:"20px", border:"none", cursor:"pointer", fontSize:"13px", fontWeight:"500",
                            backgroundColor: attendanceMarks[s.id] === "Present" ? "#e8f5e9" : attendanceMarks[s.id] === "Absent" ? "#ffebee" : attendanceMarks[s.id] === "Leave" ? "#fff3e0" : "#f5f5f5",
                            color: attendanceMarks[s.id] === "Present" ? "#2e7d32" : attendanceMarks[s.id] === "Absent" ? "#c62828" : attendanceMarks[s.id] === "Leave" ? "#e65100" : "#666"
                          }}>
                          {attendanceMarks[s.id] || "Mark"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div style={{ marginTop:"20px", textAlign:"right" }}>
                <button onClick={saveAttendance}
                  style={{ padding:"12px 32px", backgroundColor:"#1a73e8", color:"white", border:"none", borderRadius:"8px", cursor:"pointer", fontSize:"15px", fontWeight:"500" }}>
                  💾 Save Attendance
                </button>
              </div>
            </div>
          )}

          {/* QR Attendance */}
          {activeTab === "qr" && (
            <div>
              <h3 style={{ marginBottom:"8px" }}>📱 Smart QR Attendance</h3>
              <p style={{ color:"#666", fontSize:"14px", marginBottom:"20px" }}>Click student card to simulate QR scan</p>

              <div style={{ display:"flex", gap:"12px", marginBottom:"20px", flexWrap:"wrap" }}>
                <div style={{ flex:1 }}>
                  <label style={{ fontSize:"13px", fontWeight:"500", display:"block", marginBottom:"4px" }}>Date</label>
                  <input type="date" style={inp} value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} />
                </div>
                <div style={{ flex:1 }}>
                  <label style={{ fontSize:"13px", fontWeight:"500", display:"block", marginBottom:"4px" }}>Subject</label>
                  <select style={inp} value={selectedSubject} onChange={(e) => setSelectedSubject(e.target.value)}>
                    <option value="">Select Subject</option>
                    {subjects.map((s) => <option key={s.id}>{s.name}</option>)}
                    <option>Mathematics</option><option>Physics</option><option>Chemistry</option><option>Computer Science</option><option>English</option>
                  </select>
                </div>
              </div>

              {/* QR Scanner Area */}
              <div style={{ backgroundColor:"#f8f9fa", borderRadius:"12px", padding:"20px", marginBottom:"20px", textAlign:"center", border:"2px dashed #1a73e8" }}>
                <div style={{ fontSize:"48px", marginBottom:"8px" }}>📱</div>
                <p style={{ color:"#1a73e8", fontWeight:"500", margin:"0 0 4px" }}>QR Scanner Active</p>
                <p style={{ color:"#666", fontSize:"13px", margin:0 }}>Click on student card below to simulate scan</p>
              </div>

              {/* Scanned Students */}
              {qrScanned.length > 0 && (
                <div style={{ backgroundColor:"#e8f5e9", borderRadius:"8px", padding:"12px", marginBottom:"16px" }}>
                  <p style={{ margin:"0 0 8px", fontWeight:"500", color:"#2e7d32" }}>✅ Scanned ({qrScanned.length})</p>
                  <div style={{ display:"flex", gap:"8px", flexWrap:"wrap" }}>
                    {qrScanned.map((s) => (
                      <span key={s.id} style={{ backgroundColor:"white", padding:"4px 12px", borderRadius:"16px", fontSize:"13px", color:"#2e7d32" }}>
                        {s.name} - {s.scannedAt}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Student QR Cards */}
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(200px, 1fr))", gap:"12px", marginBottom:"20px" }}>
                {students.map((s) => {
                  const scanned = qrScanned.find((q) => q.id === s.id);
                  return (
                    <div key={s.id} onClick={() => simulateQRScan(s)}
                      style={{ backgroundColor: scanned ? "#e8f5e9" : "white", borderRadius:"10px", padding:"16px", border: scanned ? "2px solid #4CAF50" : "2px solid #eee", cursor:"pointer", textAlign:"center", transition:"all 0.2s" }}>
                      <div style={{ fontSize:"32px", marginBottom:"8px" }}>{scanned ? "✅" : "📱"}</div>
                      <div style={{ fontWeight:"600", fontSize:"14px" }}>{s.name}</div>
                      <div style={{ fontSize:"12px", color:"#666" }}>{s.rollNo}</div>
                      <div style={{ fontSize:"11px", color: scanned ? "#2e7d32" : "#999", marginTop:"4px" }}>
                        {scanned ? `Scanned at ${scanned.scannedAt}` : "Tap to scan QR"}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div style={{ display:"flex", gap:"10px" }}>
                <button onClick={saveQRAttendance}
                  style={{ flex:1, padding:"12px", backgroundColor:"#1a73e8", color:"white", border:"none", borderRadius:"8px", cursor:"pointer", fontSize:"15px", fontWeight:"500" }}>
                  💾 Save QR Attendance
                </button>
                <button onClick={() => setQrScanned([])}
                  style={{ padding:"12px 20px", backgroundColor:"#ea4335", color:"white", border:"none", borderRadius:"8px", cursor:"pointer" }}>
                  Reset
                </button>
              </div>
            </div>
          )}

          {/* Reports */}
          {activeTab === "report" && (
            <div>
              <h3 style={{ marginBottom:"16px" }}>📊 Attendance Reports</h3>

              <div style={{ display:"flex", gap:"12px", marginBottom:"20px", flexWrap:"wrap" }}>
                <select style={{ padding:"8px 12px", borderRadius:"6px", border:"1px solid #ddd", fontSize:"14px" }}
                  value={reportFilter.student} onChange={(e) => setReportFilter({ ...reportFilter, student:e.target.value })}>
                  {uniqueStudentNames.map((n) => <option key={n}>{n}</option>)}
                </select>
                <select style={{ padding:"8px 12px", borderRadius:"6px", border:"1px solid #ddd", fontSize:"14px" }}
                  value={reportFilter.subject} onChange={(e) => setReportFilter({ ...reportFilter, subject:e.target.value })}>
                  {uniqueSubjects.map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>

              {/* Student Attendance Summary */}
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(250px, 1fr))", gap:"16px", marginBottom:"24px" }}>
                {students.map((s) => {
                  const percent = getAttendancePercent(s.id);
                  const records = getStudentAttendance(s.id);
                  const present = records.filter((r) => r.status === "Present").length;
                  return (
                    <div key={s.id} style={{ backgroundColor:"white", borderRadius:"10px", padding:"16px", border:"1px solid #eee" }}>
                      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"start", marginBottom:"12px" }}>
                        <div>
                          <h4 style={{ margin:0, fontSize:"14px" }}>{s.name}</h4>
                          <span style={{ fontSize:"12px", color:"#666" }}>{s.rollNo}</span>
                        </div>
                        <span style={{ fontSize:"18px", fontWeight:"700", color: percent >= 75 ? "#34a853" : percent >= 50 ? "#f9ab00" : "#ea4335" }}>{percent}%</span>
                      </div>
                      <div style={{ backgroundColor:"#f0f0f0", borderRadius:"4px", height:"8px", marginBottom:"8px" }}>
                        <div style={{ width:`${percent}%`, backgroundColor: percent >= 75 ? "#34a853" : percent >= 50 ? "#f9ab00" : "#ea4335", height:"8px", borderRadius:"4px", transition:"width 0.3s" }} />
                      </div>
                      <p style={{ margin:0, fontSize:"12px", color:"#666" }}>{present} / {records.length} classes attended</p>
                      {percent < 75 && <p style={{ margin:"4px 0 0", fontSize:"12px", color:"#ea4335" }}>⚠️ Low attendance!</p>}
                    </div>
                  );
                })}
              </div>

              {/* Detailed Report Table */}
              {filteredReport.length > 0 && (
                <div>
                  <h4 style={{ marginBottom:"12px" }}>Detailed Records</h4>
                  <table style={{ width:"100%", borderCollapse:"collapse" }}>
                    <thead>
                      <tr style={{ backgroundColor:"#f8f9fa" }}>
                        <th style={{ padding:"8px 12px", textAlign:"left", fontSize:"13px" }}>Student</th>
                        <th style={{ padding:"8px 12px", textAlign:"left", fontSize:"13px" }}>Subject</th>
                        <th style={{ padding:"8px 12px", textAlign:"left", fontSize:"13px" }}>Date</th>
                        <th style={{ padding:"8px 12px", textAlign:"center", fontSize:"13px" }}>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredReport.slice(0,20).map((a, i) => (
                        <tr key={i} style={{ borderBottom:"1px solid #f0f0f0" }}>
                          <td style={{ padding:"8px 12px", fontSize:"13px" }}>{a.studentName} ({a.rollNo})</td>
                          <td style={{ padding:"8px 12px", fontSize:"13px" }}>{a.subject}</td>
                          <td style={{ padding:"8px 12px", fontSize:"13px" }}>{a.date}</td>
                          <td style={{ padding:"8px 12px", textAlign:"center" }}>
                            <span style={{ padding:"3px 12px", borderRadius:"12px", fontSize:"12px",
                              backgroundColor: a.status==="Present"?"#e8f5e9":a.status==="Absent"?"#ffebee":"#fff3e0",
                              color: a.status==="Present"?"#2e7d32":a.status==="Absent"?"#c62828":"#e65100" }}>
                              {a.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {filteredReport.length === 0 && <p style={{ textAlign:"center", color:"#666", padding:"20px" }}>No records found! Mark attendance first.</p>}
            </div>
          )}

          {/* History */}
          {activeTab === "history" && (
            <div>
              <h3 style={{ marginBottom:"16px" }}>📅 Student Attendance History</h3>
              {students.map((s) => {
                const records = getStudentAttendance(s.id);
                if (records.length === 0) return null;
                const percent = getAttendancePercent(s.id);
                return (
                  <div key={s.id} style={{ marginBottom:"20px", border:"1px solid #eee", borderRadius:"10px", overflow:"hidden" }}>
                    <div style={{ backgroundColor: percent >= 75 ? "#e8f5e9" : "#ffebee", padding:"12px 16px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                      <span style={{ fontWeight:"600" }}>🎓 {s.name} ({s.rollNo})</span>
                      <span style={{ fontWeight:"700", color: percent >= 75 ? "#2e7d32" : "#c62828" }}>{percent}% Attendance</span>
                    </div>
                    <table style={{ width:"100%", borderCollapse:"collapse" }}>
                      <thead>
                        <tr style={{ backgroundColor:"#f8f9fa" }}>
                          <th style={{ padding:"8px 12px", textAlign:"left", fontSize:"13px" }}>Date</th>
                          <th style={{ padding:"8px 12px", textAlign:"left", fontSize:"13px" }}>Subject</th>
                          <th style={{ padding:"8px 12px", textAlign:"center", fontSize:"13px" }}>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {records.slice(0,5).map((r, i) => (
                          <tr key={i} style={{ borderTop:"1px solid #f0f0f0" }}>
                            <td style={{ padding:"8px 12px", fontSize:"13px" }}>{r.date}</td>
                            <td style={{ padding:"8px 12px", fontSize:"13px" }}>{r.subject}</td>
                            <td style={{ padding:"8px 12px", textAlign:"center" }}>
                              <span style={{ padding:"3px 12px", borderRadius:"12px", fontSize:"12px",
                                backgroundColor: r.status==="Present"?"#e8f5e9":r.status==="Absent"?"#ffebee":"#fff3e0",
                                color: r.status==="Present"?"#2e7d32":r.status==="Absent"?"#c62828":"#e65100" }}>
                                {r.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              })}
              {attendance.length === 0 && <p style={{ textAlign:"center", color:"#666", padding:"20px" }}>No attendance records yet!</p>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Attendance;