import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { scheduleAPI } from "../services/api";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const TIMES = ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM"];
const colorOptions = ["#e3f2fd","#e8f5e9","#fff3e0","#fce4ec","#f3e5f5","#e0f7fa","#f1f8e9","#ede7f6"];

const defaultSubjects = [
  { id:1, name:"Mathematics", code:"MA101", credits:4, semester:"Semester 1", teacher:"Kumar", color:"#e3f2fd" },
  { id:2, name:"Physics", code:"PH101", credits:3, semester:"Semester 1", teacher:"Priya", color:"#f3e5f5" },
  { id:3, name:"Chemistry", code:"CH101", credits:3, semester:"Semester 2", teacher:"Raja", color:"#e0f7fa" },
  { id:4, name:"Computer Science", code:"CS101", credits:4, semester:"Semester 2", teacher:"", color:"#ede7f6" },
];

const defaultTeachers = [
  { id:1, name:"Kumar", email:"kumar@school.com", subject:"Mathematics", phone:"9876543210", availability:["Monday","Tuesday","Wednesday"], status:"Active" },
  { id:2, name:"Priya", email:"priya@school.com", subject:"Science", phone:"9876543211", availability:["Tuesday","Thursday","Friday"], status:"Active" },
  { id:3, name:"Raja", email:"raja@school.com", subject:"English", phone:"9876543212", availability:["Monday","Wednesday","Friday"], status:"Active" },
];

const defaultStudents = [
  { id:1, name:"Arun Kumar", rollNo:"CS001", email:"arun@student.com", phone:"9876543001", department:"Computer Science", semester:"Semester 1", courses:["Mathematics","Computer Science"], status:"Active" },
  { id:2, name:"Priya Devi", rollNo:"CS002", email:"priya@student.com", phone:"9876543002", department:"Computer Science", semester:"Semester 1", courses:["Physics","Mathematics"], status:"Active" },
  { id:3, name:"Ravi Raja", rollNo:"EC001", email:"ravi@student.com", phone:"9876543003", department:"Electronics", semester:"Semester 2", courses:["Chemistry","Physics"], status:"Active" },
];

function Home() {
  const [schedules, setSchedules] = useState([]);
  const [classrooms, setClassrooms] = useState(() => { const s = localStorage.getItem("classrooms"); return s ? JSON.parse(s) : [{ id:1, room:"Room 101", capacity:40, type:"Lecture Hall", status:"Available" },{ id:2, room:"Room 102", capacity:30, type:"Lab", status:"Available" },{ id:3, room:"Room 103", capacity:25, type:"Tutorial", status:"Occupied" }]; });
  const [subjects, setSubjects] = useState(() => { const s = localStorage.getItem("subjects"); return s ? JSON.parse(s) : defaultSubjects; });
  const [teachers, setTeachers] = useState(() => { const s = localStorage.getItem("teachers"); return s ? JSON.parse(s) : defaultTeachers; });
  const [students, setStudents] = useState(() => { const s = localStorage.getItem("students"); return s ? JSON.parse(s) : defaultStudents; });
  const [showAddRoom, setShowAddRoom] = useState(false);
  const [showAddSubject, setShowAddSubject] = useState(false);
  const [showAddTeacher, setShowAddTeacher] = useState(false);
  const [showAddStudent, setShowAddStudent] = useState(false);
  const [editRoom, setEditRoom] = useState(null);
  const [editSubject, setEditSubject] = useState(null);
  const [editTeacher, setEditTeacher] = useState(null);
  const [editStudent, setEditStudent] = useState(null);
  const [viewTeacherTimetable, setViewTeacherTimetable] = useState(null);
  const [viewStudentTimetable, setViewStudentTimetable] = useState(null);
  const [newRoom, setNewRoom] = useState({ room:"", capacity:"", type:"Lecture Hall", status:"Available" });
  const [newSubject, setNewSubject] = useState({ name:"", code:"", credits:"", semester:"Semester 1", teacher:"", color:"#e3f2fd" });
  const [newTeacher, setNewTeacher] = useState({ name:"", email:"", subject:"", phone:"", availability:[], status:"Active" });
  const [newStudent, setNewStudent] = useState({ name:"", rollNo:"", email:"", phone:"", department:"Computer Science", semester:"Semester 1", courses:[], status:"Active" });
  const [teacherFilter, setTeacherFilter] = useState("All");
  const [semesterFilter, setSemesterFilter] = useState("All");
  const [activeTab, setActiveTab] = useState("dashboard");
  const [conflicts, setConflicts] = useState([]);
  const [subjectSearch, setSubjectSearch] = useState("");
  const [teacherSearch, setTeacherSearch] = useState("");
  const [studentSearch, setStudentSearch] = useState("");
  const [studentDeptFilter, setStudentDeptFilter] = useState("All");
  const role = localStorage.getItem("role");

  useEffect(() => {
    scheduleAPI.getAllSchedules().then((data) => { setSchedules(data); detectConflicts(data); }).catch(() => setSchedules([]));
  }, []);

  useEffect(() => { localStorage.setItem("classrooms", JSON.stringify(classrooms)); }, [classrooms]);
  useEffect(() => { localStorage.setItem("subjects", JSON.stringify(subjects)); }, [subjects]);
  useEffect(() => { localStorage.setItem("teachers", JSON.stringify(teachers)); }, [teachers]);
  useEffect(() => { localStorage.setItem("students", JSON.stringify(students)); }, [students]);

  const detectConflicts = (data) => {
    const found = [];
    for (let i = 0; i < data.length; i++)
      for (let j = i + 1; j < data.length; j++)
        if (data[i].room === data[j].room && data[i].day === data[j].day && data[i].time === data[j].time)
          found.push(`⚠️ ${data[i].subject} & ${data[j].subject} - ${data[i].room} on ${data[i].day} at ${data[i].time}`);
    setConflicts(found);
  };

  const allTeacherNames = ["All", ...new Set(schedules.map((s) => s.teacher).filter(Boolean))];
  const semesters = ["All", ...new Set(schedules.map((s) => s.semester).filter(Boolean))];
  const departments = ["All", ...new Set(students.map((s) => s.department).filter(Boolean))];
  const filteredSchedules = schedules.filter((s) => (teacherFilter === "All" || s.teacher === teacherFilter) && (semesterFilter === "All" || s.semester === semesterFilter));
  const getScheduleForCell = (day, time) => filteredSchedules.filter((s) => s.day === day && s.time === time);
  const available = classrooms.filter((c) => c.status === "Available").length;
  const occupied = classrooms.filter((c) => c.status === "Occupied").length;
  const filteredSubjects = subjects.filter((s) => s.name?.toLowerCase().includes(subjectSearch.toLowerCase()) || s.code?.toLowerCase().includes(subjectSearch.toLowerCase()));
  const filteredTeachers = teachers.filter((t) => t.name?.toLowerCase().includes(teacherSearch.toLowerCase()) || t.subject?.toLowerCase().includes(teacherSearch.toLowerCase()));
  const filteredStudents = students.filter((s) =>
    (studentDeptFilter === "All" || s.department === studentDeptFilter) &&
    (s.name?.toLowerCase().includes(studentSearch.toLowerCase()) ||
     s.rollNo?.toLowerCase().includes(studentSearch.toLowerCase()) ||
     s.email?.toLowerCase().includes(studentSearch.toLowerCase()))
  );

  const handleAddRoom = () => { if (!newRoom.room || !newRoom.capacity) { alert("Required!"); return; } setClassrooms([...classrooms, { ...newRoom, id:Date.now() }]); setNewRoom({ room:"", capacity:"", type:"Lecture Hall", status:"Available" }); setShowAddRoom(false); };
  const handleDeleteRoom = (id) => { if (window.confirm("Delete?")) setClassrooms(classrooms.filter((c) => c.id !== id)); };
  const handleEditRoomSave = () => { setClassrooms(classrooms.map((c) => c.id === editRoom.id ? editRoom : c)); setEditRoom(null); };
  const toggleStatus = (id) => setClassrooms(classrooms.map((c) => c.id === id ? { ...c, status: c.status === "Available" ? "Occupied" : "Available" } : c));
  const handleAddSubject = () => { if (!newSubject.name || !newSubject.code) { alert("Required!"); return; } setSubjects([...subjects, { ...newSubject, id:Date.now() }]); setNewSubject({ name:"", code:"", credits:"", semester:"Semester 1", teacher:"", color:"#e3f2fd" }); setShowAddSubject(false); };
  const handleDeleteSubject = (id) => { if (window.confirm("Delete?")) setSubjects(subjects.filter((s) => s.id !== id)); };
  const handleEditSubjectSave = () => { setSubjects(subjects.map((s) => s.id === editSubject.id ? editSubject : s)); setEditSubject(null); };
  const handleAddTeacher = () => { if (!newTeacher.name || !newTeacher.email) { alert("Required!"); return; } setTeachers([...teachers, { ...newTeacher, id:Date.now() }]); setNewTeacher({ name:"", email:"", subject:"", phone:"", availability:[], status:"Active" }); setShowAddTeacher(false); };
  const handleDeleteTeacher = (id) => { if (window.confirm("Delete?")) setTeachers(teachers.filter((t) => t.id !== id)); };
  const handleEditTeacherSave = () => { setTeachers(teachers.map((t) => t.id === editTeacher.id ? editTeacher : t)); setEditTeacher(null); };
  const handleAddStudent = () => { if (!newStudent.name || !newStudent.rollNo) { alert("Name & Roll No required!"); return; } setStudents([...students, { ...newStudent, id:Date.now() }]); setNewStudent({ name:"", rollNo:"", email:"", phone:"", department:"Computer Science", semester:"Semester 1", courses:[], status:"Active" }); setShowAddStudent(false); };
  const handleDeleteStudent = (id) => { if (window.confirm("Delete student?")) setStudents(students.filter((s) => s.id !== id)); };
  const handleEditStudentSave = () => { setStudents(students.map((s) => s.id === editStudent.id ? editStudent : s)); setEditStudent(null); };
  const toggleAvailability = (day, obj, setObj) => { const avail = obj.availability || []; setObj({ ...obj, availability: avail.includes(day) ? avail.filter((d) => d !== day) : [...avail, day] }); };
  const toggleCourse = (course, obj, setObj) => { const courses = obj.courses || []; setObj({ ...obj, courses: courses.includes(course) ? courses.filter((c) => c !== course) : [...courses, course] }); };

  const getStudentTimetable = (student) => schedules.filter((s) => student.courses?.includes(s.subject) || s.semester === student.semester);

  const inp = { width:"100%", padding:"8px", borderRadius:"6px", border:"1px solid #ddd", fontSize:"14px", boxSizing:"border-box", marginBottom:"12px" };
  const tabBtn = (tab) => ({ padding:"10px 14px", border:"none", cursor:"pointer", borderBottom: activeTab === tab ? "3px solid #1a73e8" : "3px solid transparent", backgroundColor:"transparent", fontWeight: activeTab === tab ? "600" : "400", color: activeTab === tab ? "#1a73e8" : "#666", fontSize:"13px" });
  const cardStyle = (color) => ({ backgroundColor:color, borderRadius:"12px", padding:"20px", color:"white", flex:1, minWidth:"120px", textAlign:"center", boxShadow:"0 4px 12px rgba(0,0,0,0.1)" });
  const modalOverlay = { position:"fixed", top:0, left:0, width:"100%", height:"100%", backgroundColor:"rgba(0,0,0,0.5)", display:"flex", justifyContent:"center", alignItems:"center", zIndex:1000 };
  const modalBox = { backgroundColor:"white", padding:"30px", borderRadius:"12px", width:"440px", maxHeight:"90vh", overflowY:"auto" };

  return (
    <div style={{ backgroundColor:"#f0f2f5", minHeight:"100vh", padding:"24px" }}>

      {/* Banner */}
      <div style={{ backgroundColor:"#1a73e8", borderRadius:"12px", padding:"24px", color:"white", marginBottom:"24px" }}>
        <h1 style={{ margin:"0 0 8px" }}>🏫 Smart Classroom Timetable System</h1>
        <p style={{ margin:0, opacity:0.9 }}>Welcome back, {role?.toUpperCase()}!</p>
      </div>

      {/* Conflicts */}
      {conflicts.length > 0 && (
        <div style={{ backgroundColor:"#fff3e0", borderRadius:"8px", padding:"16px", marginBottom:"20px", borderLeft:"4px solid #ff9800" }}>
          <strong>🚨 Conflicts!</strong>
          {conflicts.map((c, i) => <p key={i} style={{ margin:"4px 0", fontSize:"14px" }}>{c}</p>)}
        </div>
      )}

      {/* Stats */}
      <div style={{ display:"flex", gap:"14px", marginBottom:"24px", flexWrap:"wrap" }}>
        <div style={cardStyle("#1a73e8")}><div style={{ fontSize:"28px", fontWeight:"700" }}>{schedules.length}</div><div style={{ fontSize:"12px" }}>Schedules</div></div>
        <div style={cardStyle("#34a853")}><div style={{ fontSize:"28px", fontWeight:"700" }}>{teachers.length}</div><div style={{ fontSize:"12px" }}>Teachers</div></div>
        <div style={cardStyle("#e91e63")}><div style={{ fontSize:"28px", fontWeight:"700" }}>{students.length}</div><div style={{ fontSize:"12px" }}>Students</div></div>
        <div style={cardStyle("#f9ab00")}><div style={{ fontSize:"28px", fontWeight:"700", color:"#333" }}>{subjects.length}</div><div style={{ fontSize:"12px", color:"#333" }}>Subjects</div></div>
        <div style={cardStyle("#34a853")}><div style={{ fontSize:"28px", fontWeight:"700" }}>{available}</div><div style={{ fontSize:"12px" }}>Available</div></div>
        <div style={cardStyle("#ea4335")}><div style={{ fontSize:"28px", fontWeight:"700" }}>{occupied}</div><div style={{ fontSize:"12px" }}>Occupied</div></div>
        <div style={cardStyle("#9c27b0")}><div style={{ fontSize:"28px", fontWeight:"700" }}>{conflicts.length}</div><div style={{ fontSize:"12px" }}>Conflicts</div></div>
      </div>

      {/* Quick Actions */}
      <div style={{ display:"flex", gap:"12px", marginBottom:"24px", flexWrap:"wrap" }}>
        <Link to="/add" style={{ padding:"10px 20px", backgroundColor:"#1a73e8", color:"white", borderRadius:"8px", textDecoration:"none", fontWeight:"500" }}>➕ Add Timetable</Link>
        <Link to="/view" style={{ padding:"10px 20px", backgroundColor:"#34a853", color:"white", borderRadius:"8px", textDecoration:"none", fontWeight:"500" }}>📋 View Timetable</Link>
        <Link to="/profile" style={{ padding:"10px 20px", backgroundColor:"#9c27b0", color:"white", borderRadius:"8px", textDecoration:"none", fontWeight:"500" }}>👤 My Profile</Link>
      </div>

      {/* Main Tabs */}
      <div style={{ backgroundColor:"white", borderRadius:"12px", boxShadow:"0 2px 8px rgba(0,0,0,0.08)", overflow:"hidden" }}>
        <div style={{ display:"flex", borderBottom:"1px solid #eee", padding:"0 16px", overflowX:"auto" }}>
          <button style={tabBtn("dashboard")} onClick={() => setActiveTab("dashboard")}>📅 Weekly</button>
          <button style={tabBtn("teacher")} onClick={() => setActiveTab("teacher")}>👨‍🏫 Teachers</button>
          <button style={tabBtn("student")} onClick={() => setActiveTab("student")}>🎓 Students</button>
          <button style={tabBtn("subject")} onClick={() => setActiveTab("subject")}>📚 Subjects</button>
          <button style={tabBtn("classroom")} onClick={() => setActiveTab("classroom")}>🏛️ Classrooms</button>
        </div>

        <div style={{ padding:"24px" }}>

          {/* Weekly Timetable */}
          {activeTab === "dashboard" && (
            <div>
              <div style={{ display:"flex", gap:"12px", marginBottom:"20px", flexWrap:"wrap" }}>
                <select value={semesterFilter} onChange={(e) => setSemesterFilter(e.target.value)} style={{ padding:"8px 12px", borderRadius:"6px", border:"1px solid #ddd" }}>
                  {semesters.map((s) => <option key={s}>{s}</option>)}
                </select>
                <select value={teacherFilter} onChange={(e) => setTeacherFilter(e.target.value)} style={{ padding:"8px 12px", borderRadius:"6px", border:"1px solid #ddd" }}>
                  {allTeacherNames.map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div style={{ overflowX:"auto" }}>
                <table style={{ width:"100%", borderCollapse:"collapse", minWidth:"700px" }}>
                  <thead>
                    <tr>
                      <th style={{ padding:"10px", backgroundColor:"#1a73e8", color:"white", minWidth:"80px" }}>Time</th>
                      {DAYS.map((d) => <th key={d} style={{ padding:"10px", backgroundColor:"#1a73e8", color:"white", textAlign:"center" }}>{d}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {TIMES.map((time) => (
                      <tr key={time}>
                        <td style={{ padding:"8px", fontWeight:"500", fontSize:"13px", backgroundColor:"#f8f9fa", borderBottom:"1px solid #eee" }}>{time}</td>
                        {DAYS.map((day) => {
                          const cells = getScheduleForCell(day, time);
                          return (
                            <td key={day} style={{ padding:"4px", borderBottom:"1px solid #eee", borderLeft:"1px solid #eee", verticalAlign:"top" }}>
                              {cells.map((s, i) => (
                                <div key={i} style={{ backgroundColor:s.color||"#e3f2fd", borderRadius:"6px", padding:"6px 8px", marginBottom:"4px", fontSize:"12px", borderLeft:"3px solid #1a73e8" }}>
                                  <strong>{s.subject}</strong><br/>{s.teacher}<br/><span style={{ color:"#666" }}>{s.room}</span>
                                </div>
                              ))}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Teacher Management */}
          {activeTab === "teacher" && (
            <div>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"16px", flexWrap:"wrap", gap:"10px" }}>
                <h3 style={{ margin:0 }}>👨‍🏫 Teacher Management</h3>
                <div style={{ display:"flex", gap:"10px" }}>
                  <input type="text" placeholder="Search..." value={teacherSearch} onChange={(e) => setTeacherSearch(e.target.value)} style={{ padding:"8px 12px", borderRadius:"6px", border:"1px solid #ddd" }} />
                  <button onClick={() => setShowAddTeacher(true)} style={{ padding:"8px 20px", backgroundColor:"#1a73e8", color:"white", border:"none", borderRadius:"6px", cursor:"pointer" }}>+ Add</button>
                </div>
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(300px, 1fr))", gap:"16px", marginBottom:"24px" }}>
                {filteredTeachers.map((t) => (
                  <div key={t.id} style={{ backgroundColor:"white", borderRadius:"10px", padding:"20px", border:"1px solid #eee", boxShadow:"0 2px 8px rgba(0,0,0,0.06)" }}>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"start", marginBottom:"12px" }}>
                      <div style={{ display:"flex", alignItems:"center", gap:"12px" }}>
                        <div style={{ width:"46px", height:"46px", borderRadius:"50%", backgroundColor:"#e8f0fe", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"20px" }}>👨‍🏫</div>
                        <div>
                          <h4 style={{ margin:0 }}>{t.name}</h4>
                          <span style={{ fontSize:"12px", color:"#1a73e8", backgroundColor:"#e8f0fe", padding:"2px 8px", borderRadius:"4px" }}>{t.subject}</span>
                        </div>
                      </div>
                      <span style={{ fontSize:"12px", padding:"3px 10px", borderRadius:"12px", backgroundColor:t.status==="Active"?"#e8f5e9":"#ffebee", color:t.status==="Active"?"#2e7d32":"#c62828" }}>{t.status}</span>
                    </div>
                    <p style={{ margin:"4px 0", fontSize:"13px", color:"#555" }}>📧 {t.email}</p>
                    <p style={{ margin:"4px 0", fontSize:"13px", color:"#555" }}>📱 {t.phone}</p>
                    <div style={{ margin:"10px 0" }}>
                      <p style={{ margin:"0 0 6px", fontSize:"13px", fontWeight:"500" }}>📅 Availability:</p>
                      <div style={{ display:"flex", gap:"4px", flexWrap:"wrap" }}>
                        {DAYS.map((day) => (
                          <span key={day} style={{ fontSize:"11px", padding:"2px 8px", borderRadius:"10px", backgroundColor:t.availability?.includes(day)?"#e8f0fe":"#f5f5f5", color:t.availability?.includes(day)?"#1a73e8":"#999" }}>{day.slice(0,3)}</span>
                        ))}
                      </div>
                    </div>
                    <p style={{ margin:"4px 0 12px", fontSize:"13px" }}><strong>Classes:</strong> {schedules.filter((s) => s.teacher === t.name).length}</p>
                    <div style={{ display:"flex", gap:"8px" }}>
                      <button onClick={() => setViewTeacherTimetable(t)} style={{ flex:1, padding:"6px", backgroundColor:"#e8f0fe", color:"#1a73e8", border:"none", borderRadius:"6px", cursor:"pointer", fontSize:"12px" }}>📋 Timetable</button>
                      <button onClick={() => setEditTeacher({ ...t })} style={{ padding:"6px 12px", backgroundColor:"#4CAF50", color:"white", border:"none", borderRadius:"6px", cursor:"pointer", fontSize:"12px" }}>Edit</button>
                      <button onClick={() => handleDeleteTeacher(t.id)} style={{ padding:"6px 12px", backgroundColor:"#f44336", color:"white", border:"none", borderRadius:"6px", cursor:"pointer", fontSize:"12px" }}>Del</button>
                    </div>
                  </div>
                ))}
              </div>
              {viewTeacherTimetable && (
                <div style={{ border:"1px solid #eee", borderRadius:"10px", overflow:"hidden" }}>
                  <div style={{ backgroundColor:"#1a73e8", padding:"12px 16px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                    <span style={{ color:"white", fontWeight:"600" }}>📋 {viewTeacherTimetable.name}'s Timetable</span>
                    <button onClick={() => setViewTeacherTimetable(null)} style={{ backgroundColor:"transparent", border:"1px solid white", color:"white", padding:"4px 12px", borderRadius:"4px", cursor:"pointer" }}>Close</button>
                  </div>
                  <table style={{ width:"100%", borderCollapse:"collapse" }}>
                    <thead><tr style={{ backgroundColor:"#f8f9fa" }}>
                      <th style={{ padding:"8px 12px", textAlign:"left", fontSize:"13px" }}>Subject</th>
                      <th style={{ padding:"8px 12px", textAlign:"left", fontSize:"13px" }}>Day</th>
                      <th style={{ padding:"8px 12px", textAlign:"left", fontSize:"13px" }}>Time</th>
                      <th style={{ padding:"8px 12px", textAlign:"left", fontSize:"13px" }}>Room</th>
                      <th style={{ padding:"8px 12px", textAlign:"left", fontSize:"13px" }}>Semester</th>
                    </tr></thead>
                    <tbody>
                      {schedules.filter((s) => s.teacher === viewTeacherTimetable.name).length === 0
                        ? <tr><td colSpan="5" style={{ padding:"16px", textAlign:"center", color:"#666" }}>No schedules yet!</td></tr>
                        : schedules.filter((s) => s.teacher === viewTeacherTimetable.name).map((s, i) => (
                          <tr key={i} style={{ borderTop:"1px solid #eee" }}>
                            <td style={{ padding:"8px 12px" }}><span style={{ backgroundColor:s.color||"#e3f2fd", padding:"2px 8px", borderRadius:"4px", fontSize:"13px" }}>{s.subject}</span></td>
                            <td style={{ padding:"8px 12px", fontSize:"13px" }}>{s.day}</td>
                            <td style={{ padding:"8px 12px", fontSize:"13px" }}>{s.time}</td>
                            <td style={{ padding:"8px 12px", fontSize:"13px" }}>{s.room}</td>
                            <td style={{ padding:"8px 12px", fontSize:"13px" }}>{s.semester}</td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* Student Management */}
          {activeTab === "student" && (
            <div>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"16px", flexWrap:"wrap", gap:"10px" }}>
                <h3 style={{ margin:0 }}>🎓 Student Management</h3>
                <div style={{ display:"flex", gap:"10px", flexWrap:"wrap" }}>
                  <input type="text" placeholder="Search name/roll..." value={studentSearch} onChange={(e) => setStudentSearch(e.target.value)} style={{ padding:"8px 12px", borderRadius:"6px", border:"1px solid #ddd" }} />
                  <select value={studentDeptFilter} onChange={(e) => setStudentDeptFilter(e.target.value)} style={{ padding:"8px 12px", borderRadius:"6px", border:"1px solid #ddd" }}>
                    {departments.map((d) => <option key={d}>{d}</option>)}
                  </select>
                  <button onClick={() => setShowAddStudent(true)} style={{ padding:"8px 20px", backgroundColor:"#e91e63", color:"white", border:"none", borderRadius:"6px", cursor:"pointer" }}>+ Add Student</button>
                </div>
              </div>

              {/* Student Stats */}
              <div style={{ display:"flex", gap:"12px", marginBottom:"20px", flexWrap:"wrap" }}>
                {["Computer Science","Electronics","Mechanical","Civil"].map((dept) => (
                  <div key={dept} style={{ backgroundColor:"#fce4ec", padding:"6px 14px", borderRadius:"20px", fontSize:"13px", color:"#c2185b" }}>
                    {dept}: {students.filter((s) => s.department === dept).length}
                  </div>
                ))}
              </div>

              {/* Student Cards */}
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(300px, 1fr))", gap:"16px" }}>
                {filteredStudents.map((st) => (
                  <div key={st.id} style={{ backgroundColor:"white", borderRadius:"10px", padding:"20px", border:"1px solid #eee", boxShadow:"0 2px 8px rgba(0,0,0,0.06)" }}>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"start", marginBottom:"12px" }}>
                      <div style={{ display:"flex", alignItems:"center", gap:"12px" }}>
                        <div style={{ width:"46px", height:"46px", borderRadius:"50%", backgroundColor:"#fce4ec", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"20px" }}>🎓</div>
                        <div>
                          <h4 style={{ margin:0 }}>{st.name}</h4>
                          <span style={{ fontSize:"12px", color:"#c2185b", backgroundColor:"#fce4ec", padding:"2px 8px", borderRadius:"4px" }}>{st.rollNo}</span>
                        </div>
                      </div>
                      <span style={{ fontSize:"12px", padding:"3px 10px", borderRadius:"12px", backgroundColor:st.status==="Active"?"#e8f5e9":"#ffebee", color:st.status==="Active"?"#2e7d32":"#c62828" }}>{st.status}</span>
                    </div>
                    <p style={{ margin:"4px 0", fontSize:"13px", color:"#555" }}>📧 {st.email}</p>
                    <p style={{ margin:"4px 0", fontSize:"13px", color:"#555" }}>📱 {st.phone}</p>
                    <p style={{ margin:"4px 0", fontSize:"13px", color:"#555" }}>🏢 {st.department}</p>
                    <p style={{ margin:"4px 0", fontSize:"13px", color:"#555" }}>📅 {st.semester}</p>
                    {st.courses?.length > 0 && (
                      <div style={{ margin:"8px 0" }}>
                        <p style={{ margin:"0 0 4px", fontSize:"12px", fontWeight:"500" }}>📚 Courses:</p>
                        <div style={{ display:"flex", gap:"4px", flexWrap:"wrap" }}>
                          {st.courses.map((c) => <span key={c} style={{ fontSize:"11px", padding:"2px 8px", borderRadius:"10px", backgroundColor:"#e8f0fe", color:"#1a73e8" }}>{c}</span>)}
                        </div>
                      </div>
                    )}
                    <div style={{ display:"flex", gap:"8px", marginTop:"12px" }}>
                      <button onClick={() => setViewStudentTimetable(st)} style={{ flex:1, padding:"6px", backgroundColor:"#fce4ec", color:"#c2185b", border:"none", borderRadius:"6px", cursor:"pointer", fontSize:"12px" }}>📋 Timetable</button>
                      <button onClick={() => setEditStudent({ ...st })} style={{ padding:"6px 12px", backgroundColor:"#4CAF50", color:"white", border:"none", borderRadius:"6px", cursor:"pointer", fontSize:"12px" }}>Edit</button>
                      <button onClick={() => handleDeleteStudent(st.id)} style={{ padding:"6px 12px", backgroundColor:"#f44336", color:"white", border:"none", borderRadius:"6px", cursor:"pointer", fontSize:"12px" }}>Del</button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Student Timetable View */}
              {viewStudentTimetable && (
                <div style={{ border:"1px solid #eee", borderRadius:"10px", overflow:"hidden", marginTop:"24px" }}>
                  <div style={{ backgroundColor:"#e91e63", padding:"12px 16px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                    <span style={{ color:"white", fontWeight:"600" }}>📋 {viewStudentTimetable.name}'s Timetable ({viewStudentTimetable.semester})</span>
                    <button onClick={() => setViewStudentTimetable(null)} style={{ backgroundColor:"transparent", border:"1px solid white", color:"white", padding:"4px 12px", borderRadius:"4px", cursor:"pointer" }}>Close</button>
                  </div>
                  <table style={{ width:"100%", borderCollapse:"collapse" }}>
                    <thead><tr style={{ backgroundColor:"#f8f9fa" }}>
                      <th style={{ padding:"8px 12px", textAlign:"left", fontSize:"13px" }}>Subject</th>
                      <th style={{ padding:"8px 12px", textAlign:"left", fontSize:"13px" }}>Teacher</th>
                      <th style={{ padding:"8px 12px", textAlign:"left", fontSize:"13px" }}>Day</th>
                      <th style={{ padding:"8px 12px", textAlign:"left", fontSize:"13px" }}>Time</th>
                      <th style={{ padding:"8px 12px", textAlign:"left", fontSize:"13px" }}>Room</th>
                    </tr></thead>
                    <tbody>
                      {getStudentTimetable(viewStudentTimetable).length === 0
                        ? <tr><td colSpan="5" style={{ padding:"16px", textAlign:"center", color:"#666" }}>No schedules found!</td></tr>
                        : getStudentTimetable(viewStudentTimetable).map((s, i) => (
                          <tr key={i} style={{ borderTop:"1px solid #eee" }}>
                            <td style={{ padding:"8px 12px" }}><span style={{ backgroundColor:s.color||"#e3f2fd", padding:"2px 8px", borderRadius:"4px", fontSize:"13px" }}>{s.subject}</span></td>
                            <td style={{ padding:"8px 12px", fontSize:"13px" }}>{s.teacher}</td>
                            <td style={{ padding:"8px 12px", fontSize:"13px" }}>{s.day}</td>
                            <td style={{ padding:"8px 12px", fontSize:"13px" }}>{s.time}</td>
                            <td style={{ padding:"8px 12px", fontSize:"13px" }}>{s.room}</td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* Subject Management */}
          {activeTab === "subject" && (
            <div>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"16px", flexWrap:"wrap", gap:"10px" }}>
                <h3 style={{ margin:0 }}>📚 Subject Management</h3>
                <div style={{ display:"flex", gap:"10px" }}>
                  <input type="text" placeholder="Search..." value={subjectSearch} onChange={(e) => setSubjectSearch(e.target.value)} style={{ padding:"8px 12px", borderRadius:"6px", border:"1px solid #ddd" }} />
                  <button onClick={() => setShowAddSubject(true)} style={{ padding:"8px 20px", backgroundColor:"#1a73e8", color:"white", border:"none", borderRadius:"6px", cursor:"pointer" }}>+ Add</button>
                </div>
              </div>
              <div style={{ display:"flex", gap:"12px", marginBottom:"20px", flexWrap:"wrap" }}>
                {["Semester 1","Semester 2","Semester 3","Semester 4"].map((sem) => (
                  <div key={sem} style={{ backgroundColor:"#e8f0fe", padding:"6px 14px", borderRadius:"20px", fontSize:"13px", color:"#1a73e8" }}>{sem}: {subjects.filter((s) => s.semester === sem).length}</div>
                ))}
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(260px, 1fr))", gap:"16px" }}>
                {filteredSubjects.map((s) => (
                  <div key={s.id} style={{ backgroundColor:s.color||"#e3f2fd", borderRadius:"10px", padding:"16px", borderLeft:"4px solid #1a73e8" }}>
                    <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"8px" }}>
                      <div>
                        <h4 style={{ margin:"0 0 4px" }}>{s.name}</h4>
                        <span style={{ fontSize:"12px", backgroundColor:"white", padding:"2px 8px", borderRadius:"4px", color:"#666" }}>{s.code}</span>
                      </div>
                      <div style={{ display:"flex", gap:"6px" }}>
                        <button onClick={() => setEditSubject({ ...s })} style={{ padding:"4px 8px", backgroundColor:"#4CAF50", color:"white", border:"none", borderRadius:"4px", cursor:"pointer", fontSize:"12px" }}>Edit</button>
                        <button onClick={() => handleDeleteSubject(s.id)} style={{ padding:"4px 8px", backgroundColor:"#f44336", color:"white", border:"none", borderRadius:"4px", cursor:"pointer", fontSize:"12px" }}>Del</button>
                      </div>
                    </div>
                    <p style={{ margin:"4px 0", fontSize:"13px", color:"#555" }}>📖 {s.credits} credits | 📅 {s.semester}</p>
                    {s.teacher && <p style={{ margin:"4px 0", fontSize:"13px", color:"#555" }}>👤 {s.teacher}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Classroom */}
          {activeTab === "classroom" && (
            <div>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"16px" }}>
                <h3 style={{ margin:0 }}>🏛️ Classroom Management</h3>
                <button onClick={() => setShowAddRoom(true)} style={{ padding:"8px 20px", backgroundColor:"#1a73e8", color:"white", border:"none", borderRadius:"6px", cursor:"pointer" }}>+ Add</button>
              </div>
              <table style={{ width:"100%", borderCollapse:"collapse" }}>
                <thead><tr style={{ backgroundColor:"#f8f9fa" }}>
                  <th style={{ padding:"10px", textAlign:"left", borderBottom:"2px solid #eee" }}>Room</th>
                  <th style={{ padding:"10px", textAlign:"left", borderBottom:"2px solid #eee" }}>Capacity</th>
                  <th style={{ padding:"10px", textAlign:"left", borderBottom:"2px solid #eee" }}>Type</th>
                  <th style={{ padding:"10px", textAlign:"left", borderBottom:"2px solid #eee" }}>Status</th>
                  <th style={{ padding:"10px", textAlign:"left", borderBottom:"2px solid #eee" }}>Actions</th>
                </tr></thead>
                <tbody>
                  {classrooms.map((c) => (
                    <tr key={c.id} style={{ borderBottom:"1px solid #f0f0f0" }}>
                      <td style={{ padding:"10px", fontWeight:"500" }}>{c.room}</td>
                      <td style={{ padding:"10px" }}>{c.capacity} students</td>
                      <td style={{ padding:"10px" }}>{c.type}</td>
                      <td style={{ padding:"10px" }}><span onClick={() => toggleStatus(c.id)} style={{ padding:"4px 12px", borderRadius:"20px", fontSize:"13px", cursor:"pointer", backgroundColor:c.status==="Available"?"#e8f5e9":"#ffebee", color:c.status==="Available"?"#2e7d32":"#c62828" }}>{c.status}</span></td>
                      <td style={{ padding:"10px" }}>
                        <button onClick={() => setEditRoom({ ...c })} style={{ marginRight:"8px", padding:"4px 12px", backgroundColor:"#4CAF50", color:"white", border:"none", borderRadius:"4px", cursor:"pointer" }}>Edit</button>
                        <button onClick={() => handleDeleteRoom(c.id)} style={{ padding:"4px 12px", backgroundColor:"#f44336", color:"white", border:"none", borderRadius:"4px", cursor:"pointer" }}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Add Student Modal */}
      {showAddStudent && (
        <div style={modalOverlay}>
          <div style={modalBox}>
            <h3 style={{ marginBottom:"20px" }}>🎓 Add Student</h3>
            <label>Full Name</label><input style={inp} placeholder="Student name" value={newStudent.name} onChange={(e) => setNewStudent({ ...newStudent, name:e.target.value })} />
            <label>Roll Number</label><input style={inp} placeholder="e.g. CS001" value={newStudent.rollNo} onChange={(e) => setNewStudent({ ...newStudent, rollNo:e.target.value })} />
            <label>Email</label><input style={inp} type="email" placeholder="Email" value={newStudent.email} onChange={(e) => setNewStudent({ ...newStudent, email:e.target.value })} />
            <label>Phone</label><input style={inp} placeholder="Phone" value={newStudent.phone} onChange={(e) => setNewStudent({ ...newStudent, phone:e.target.value })} />
            <label>Department</label>
            <select style={inp} value={newStudent.department} onChange={(e) => setNewStudent({ ...newStudent, department:e.target.value })}>
              <option>Computer Science</option><option>Electronics</option><option>Mechanical</option><option>Civil</option><option>Mathematics</option>
            </select>
            <label>Semester</label>
            <select style={inp} value={newStudent.semester} onChange={(e) => setNewStudent({ ...newStudent, semester:e.target.value })}>
              {["Semester 1","Semester 2","Semester 3","Semester 4","Semester 5","Semester 6","Semester 7","Semester 8"].map((s) => <option key={s}>{s}</option>)}
            </select>
            <label>Assign Courses</label>
            <div style={{ display:"flex", gap:"6px", flexWrap:"wrap", marginBottom:"12px" }}>
              {subjects.map((s) => (
                <div key={s.id} onClick={() => toggleCourse(s.name, newStudent, setNewStudent)}
                  style={{ padding:"4px 12px", borderRadius:"16px", cursor:"pointer", fontSize:"12px", backgroundColor:newStudent.courses.includes(s.name)?"#e91e63":"#f0f2f5", color:newStudent.courses.includes(s.name)?"white":"#666" }}>
                  {s.name}
                </div>
              ))}
            </div>
            <label>Status</label>
            <select style={inp} value={newStudent.status} onChange={(e) => setNewStudent({ ...newStudent, status:e.target.value })}><option>Active</option><option>Inactive</option></select>
            <div style={{ display:"flex", gap:"10px" }}>
              <button onClick={handleAddStudent} style={{ flex:1, padding:"10px", backgroundColor:"#e91e63", color:"white", border:"none", borderRadius:"6px", cursor:"pointer" }}>Add Student</button>
              <button onClick={() => setShowAddStudent(false)} style={{ flex:1, padding:"10px", backgroundColor:"#999", color:"white", border:"none", borderRadius:"6px", cursor:"pointer" }}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Student Modal */}
      {editStudent && (
        <div style={modalOverlay}>
          <div style={modalBox}>
            <h3 style={{ marginBottom:"20px" }}>✏️ Edit Student</h3>
            <label>Full Name</label><input style={inp} value={editStudent.name} onChange={(e) => setEditStudent({ ...editStudent, name:e.target.value })} />
            <label>Roll Number</label><input style={inp} value={editStudent.rollNo} onChange={(e) => setEditStudent({ ...editStudent, rollNo:e.target.value })} />
            <label>Email</label><input style={inp} value={editStudent.email} onChange={(e) => setEditStudent({ ...editStudent, email:e.target.value })} />
            <label>Phone</label><input style={inp} value={editStudent.phone} onChange={(e) => setEditStudent({ ...editStudent, phone:e.target.value })} />
            <label>Department</label>
            <select style={inp} value={editStudent.department} onChange={(e) => setEditStudent({ ...editStudent, department:e.target.value })}>
              <option>Computer Science</option><option>Electronics</option><option>Mechanical</option><option>Civil</option><option>Mathematics</option>
            </select>
            <label>Semester</label>
            <select style={inp} value={editStudent.semester} onChange={(e) => setEditStudent({ ...editStudent, semester:e.target.value })}>
              {["Semester 1","Semester 2","Semester 3","Semester 4","Semester 5","Semester 6","Semester 7","Semester 8"].map((s) => <option key={s}>{s}</option>)}
            </select>
            <label>Courses</label>
            <div style={{ display:"flex", gap:"6px", flexWrap:"wrap", marginBottom:"12px" }}>
              {subjects.map((s) => (
                <div key={s.id} onClick={() => toggleCourse(s.name, editStudent, setEditStudent)}
                  style={{ padding:"4px 12px", borderRadius:"16px", cursor:"pointer", fontSize:"12px", backgroundColor:editStudent.courses?.includes(s.name)?"#e91e63":"#f0f2f5", color:editStudent.courses?.includes(s.name)?"white":"#666" }}>
                  {s.name}
                </div>
              ))}
            </div>
            <label>Status</label>
            <select style={inp} value={editStudent.status} onChange={(e) => setEditStudent({ ...editStudent, status:e.target.value })}><option>Active</option><option>Inactive</option></select>
            <div style={{ display:"flex", gap:"10px" }}>
              <button onClick={handleEditStudentSave} style={{ flex:1, padding:"10px", backgroundColor:"#4CAF50", color:"white", border:"none", borderRadius:"6px", cursor:"pointer" }}>Save</button>
              <button onClick={() => setEditStudent(null)} style={{ flex:1, padding:"10px", backgroundColor:"#999", color:"white", border:"none", borderRadius:"6px", cursor:"pointer" }}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Add Teacher Modal */}
      {showAddTeacher && (
        <div style={modalOverlay}>
          <div style={modalBox}>
            <h3 style={{ marginBottom:"20px" }}>👨‍🏫 Add Teacher</h3>
            <label>Name</label><input style={inp} placeholder="Name" value={newTeacher.name} onChange={(e) => setNewTeacher({ ...newTeacher, name:e.target.value })} />
            <label>Email</label><input style={inp} type="email" placeholder="Email" value={newTeacher.email} onChange={(e) => setNewTeacher({ ...newTeacher, email:e.target.value })} />
            <label>Phone</label><input style={inp} placeholder="Phone" value={newTeacher.phone} onChange={(e) => setNewTeacher({ ...newTeacher, phone:e.target.value })} />
            <label>Subject</label><input style={inp} placeholder="Subject" value={newTeacher.subject} onChange={(e) => setNewTeacher({ ...newTeacher, subject:e.target.value })} />
            <label>Status</label>
            <select style={inp} value={newTeacher.status} onChange={(e) => setNewTeacher({ ...newTeacher, status:e.target.value })}><option>Active</option><option>Inactive</option></select>
            <label>Availability</label>
            <div style={{ display:"flex", gap:"8px", flexWrap:"wrap", marginBottom:"16px" }}>
              {DAYS.map((day) => (
                <div key={day} onClick={() => toggleAvailability(day, newTeacher, setNewTeacher)}
                  style={{ padding:"6px 12px", borderRadius:"20px", cursor:"pointer", fontSize:"13px", backgroundColor:newTeacher.availability.includes(day)?"#1a73e8":"#f0f2f5", color:newTeacher.availability.includes(day)?"white":"#666" }}>
                  {day.slice(0,3)}
                </div>
              ))}
            </div>
            <div style={{ display:"flex", gap:"10px" }}>
              <button onClick={handleAddTeacher} style={{ flex:1, padding:"10px", backgroundColor:"#1a73e8", color:"white", border:"none", borderRadius:"6px", cursor:"pointer" }}>Add</button>
              <button onClick={() => setShowAddTeacher(false)} style={{ flex:1, padding:"10px", backgroundColor:"#999", color:"white", border:"none", borderRadius:"6px", cursor:"pointer" }}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Teacher Modal */}
      {editTeacher && (
        <div style={modalOverlay}>
          <div style={modalBox}>
            <h3 style={{ marginBottom:"20px" }}>✏️ Edit Teacher</h3>
            <label>Name</label><input style={inp} value={editTeacher.name} onChange={(e) => setEditTeacher({ ...editTeacher, name:e.target.value })} />
            <label>Email</label><input style={inp} value={editTeacher.email} onChange={(e) => setEditTeacher({ ...editTeacher, email:e.target.value })} />
            <label>Phone</label><input style={inp} value={editTeacher.phone} onChange={(e) => setEditTeacher({ ...editTeacher, phone:e.target.value })} />
            <label>Subject</label><input style={inp} value={editTeacher.subject} onChange={(e) => setEditTeacher({ ...editTeacher, subject:e.target.value })} />
            <label>Status</label>
            <select style={inp} value={editTeacher.status} onChange={(e) => setEditTeacher({ ...editTeacher, status:e.target.value })}><option>Active</option><option>Inactive</option></select>
            <label>Availability</label>
            <div style={{ display:"flex", gap:"8px", flexWrap:"wrap", marginBottom:"16px" }}>
              {DAYS.map((day) => (
                <div key={day} onClick={() => toggleAvailability(day, editTeacher, setEditTeacher)}
                  style={{ padding:"6px 12px", borderRadius:"20px", cursor:"pointer", fontSize:"13px", backgroundColor:editTeacher.availability?.includes(day)?"#1a73e8":"#f0f2f5", color:editTeacher.availability?.includes(day)?"white":"#666" }}>
                  {day.slice(0,3)}
                </div>
              ))}
            </div>
            <div style={{ display:"flex", gap:"10px" }}>
              <button onClick={handleEditTeacherSave} style={{ flex:1, padding:"10px", backgroundColor:"#4CAF50", color:"white", border:"none", borderRadius:"6px", cursor:"pointer" }}>Save</button>
              <button onClick={() => setEditTeacher(null)} style={{ flex:1, padding:"10px", backgroundColor:"#999", color:"white", border:"none", borderRadius:"6px", cursor:"pointer" }}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Add Subject Modal */}
      {showAddSubject && (
        <div style={modalOverlay}>
          <div style={modalBox}>
            <h3 style={{ marginBottom:"20px" }}>📚 Add Subject</h3>
            <label>Name</label><input style={inp} placeholder="Subject name" value={newSubject.name} onChange={(e) => setNewSubject({ ...newSubject, name:e.target.value })} />
            <label>Code</label><input style={inp} placeholder="e.g. MA101" value={newSubject.code} onChange={(e) => setNewSubject({ ...newSubject, code:e.target.value })} />
            <label>Credits</label><input style={inp} type="number" value={newSubject.credits} onChange={(e) => setNewSubject({ ...newSubject, credits:e.target.value })} />
            <label>Semester</label>
            <select style={inp} value={newSubject.semester} onChange={(e) => setNewSubject({ ...newSubject, semester:e.target.value })}>
              {["Semester 1","Semester 2","Semester 3","Semester 4","Semester 5","Semester 6","Semester 7","Semester 8"].map((s) => <option key={s}>{s}</option>)}
            </select>
            <label>Teacher</label><input style={inp} placeholder="Teacher name" value={newSubject.teacher} onChange={(e) => setNewSubject({ ...newSubject, teacher:e.target.value })} />
            <label>Color</label>
            <div style={{ display:"flex", gap:"8px", marginBottom:"16px" }}>
              {colorOptions.map((color) => <div key={color} onClick={() => setNewSubject({ ...newSubject, color })} style={{ width:"28px", height:"28px", borderRadius:"50%", backgroundColor:color, cursor:"pointer", border:newSubject.color===color?"3px solid #1a73e8":"3px solid transparent" }} />)}
            </div>
            <div style={{ display:"flex", gap:"10px" }}>
              <button onClick={handleAddSubject} style={{ flex:1, padding:"10px", backgroundColor:"#1a73e8", color:"white", border:"none", borderRadius:"6px", cursor:"pointer" }}>Add</button>
              <button onClick={() => setShowAddSubject(false)} style={{ flex:1, padding:"10px", backgroundColor:"#999", color:"white", border:"none", borderRadius:"6px", cursor:"pointer" }}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Subject Modal */}
      {editSubject && (
        <div style={modalOverlay}>
          <div style={modalBox}>
            <h3 style={{ marginBottom:"20px" }}>✏️ Edit Subject</h3>
            <label>Name</label><input style={inp} value={editSubject.name} onChange={(e) => setEditSubject({ ...editSubject, name:e.target.value })} />
            <label>Code</label><input style={inp} value={editSubject.code} onChange={(e) => setEditSubject({ ...editSubject, code:e.target.value })} />
            <label>Credits</label><input style={inp} type="number" value={editSubject.credits} onChange={(e) => setEditSubject({ ...editSubject, credits:e.target.value })} />
            <label>Semester</label>
            <select style={inp} value={editSubject.semester} onChange={(e) => setEditSubject({ ...editSubject, semester:e.target.value })}>
              {["Semester 1","Semester 2","Semester 3","Semester 4","Semester 5","Semester 6","Semester 7","Semester 8"].map((s) => <option key={s}>{s}</option>)}
            </select>
            <label>Teacher</label><input style={inp} value={editSubject.teacher} onChange={(e) => setEditSubject({ ...editSubject, teacher:e.target.value })} />
            <label>Color</label>
            <div style={{ display:"flex", gap:"8px", marginBottom:"16px" }}>
              {colorOptions.map((color) => <div key={color} onClick={() => setEditSubject({ ...editSubject, color })} style={{ width:"28px", height:"28px", borderRadius:"50%", backgroundColor:color, cursor:"pointer", border:editSubject.color===color?"3px solid #1a73e8":"3px solid transparent" }} />)}
            </div>
            <div style={{ display:"flex", gap:"10px" }}>
              <button onClick={handleEditSubjectSave} style={{ flex:1, padding:"10px", backgroundColor:"#4CAF50", color:"white", border:"none", borderRadius:"6px", cursor:"pointer" }}>Save</button>
              <button onClick={() => setEditSubject(null)} style={{ flex:1, padding:"10px", backgroundColor:"#999", color:"white", border:"none", borderRadius:"6px", cursor:"pointer" }}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Add Room Modal */}
      {showAddRoom && (
        <div style={modalOverlay}>
          <div style={{ backgroundColor:"white", padding:"30px", borderRadius:"12px", width:"400px" }}>
            <h3 style={{ marginBottom:"20px" }}>Add Classroom</h3>
            <label>Room</label><input style={inp} placeholder="Room 104" value={newRoom.room} onChange={(e) => setNewRoom({ ...newRoom, room:e.target.value })} />
            <label>Capacity</label><input style={inp} type="number" value={newRoom.capacity} onChange={(e) => setNewRoom({ ...newRoom, capacity:e.target.value })} />
            <label>Type</label>
            <select style={inp} value={newRoom.type} onChange={(e) => setNewRoom({ ...newRoom, type:e.target.value })}><option>Lecture Hall</option><option>Lab</option><option>Tutorial</option><option>Seminar Hall</option></select>
            <label>Status</label>
            <select style={inp} value={newRoom.status} onChange={(e) => setNewRoom({ ...newRoom, status:e.target.value })}><option>Available</option><option>Occupied</option></select>
            <div style={{ display:"flex", gap:"10px" }}>
              <button onClick={handleAddRoom} style={{ flex:1, padding:"10px", backgroundColor:"#1a73e8", color:"white", border:"none", borderRadius:"6px", cursor:"pointer" }}>Add</button>
              <button onClick={() => setShowAddRoom(false)} style={{ flex:1, padding:"10px", backgroundColor:"#999", color:"white", border:"none", borderRadius:"6px", cursor:"pointer" }}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Room Modal */}
      {editRoom && (
        <div style={modalOverlay}>
          <div style={{ backgroundColor:"white", padding:"30px", borderRadius:"12px", width:"400px" }}>
            <h3 style={{ marginBottom:"20px" }}>Edit Classroom</h3>
            <label>Room</label><input style={inp} value={editRoom.room} onChange={(e) => setEditRoom({ ...editRoom, room:e.target.value })} />
            <label>Capacity</label><input style={inp} type="number" value={editRoom.capacity} onChange={(e) => setEditRoom({ ...editRoom, capacity:e.target.value })} />
            <label>Type</label>
            <select style={inp} value={editRoom.type} onChange={(e) => setEditRoom({ ...editRoom, type:e.target.value })}><option>Lecture Hall</option><option>Lab</option><option>Tutorial</option><option>Seminar Hall</option></select>
            <label>Status</label>
            <select style={inp} value={editRoom.status} onChange={(e) => setEditRoom({ ...editRoom, status:e.target.value })}><option>Available</option><option>Occupied</option></select>
            <div style={{ display:"flex", gap:"10px" }}>
              <button onClick={handleEditRoomSave} style={{ flex:1, padding:"10px", backgroundColor:"#4CAF50", color:"white", border:"none", borderRadius:"6px", cursor:"pointer" }}>Save</button>
              <button onClick={() => setEditRoom(null)} style={{ flex:1, padding:"10px", backgroundColor:"#999", color:"white", border:"none", borderRadius:"6px", cursor:"pointer" }}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;