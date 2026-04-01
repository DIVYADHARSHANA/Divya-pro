import React, { useState } from "react";

function Reports() {
  const [activeTab, setActiveTab] = useState("attendance");

  const schedules = JSON.parse(localStorage.getItem("schedules") || "[]");
  const teachers = JSON.parse(localStorage.getItem("teachers") || "[]");
  const students = JSON.parse(localStorage.getItem("students") || "[]");
  const subjects = JSON.parse(localStorage.getItem("subjects") || "[]");
  const classrooms = JSON.parse(localStorage.getItem("classrooms") || "[]");
  const attendance = JSON.parse(localStorage.getItem("attendance") || "[]");

  const defaultTeachers = teachers.length > 0 ? teachers : [
    { id:1, name:"Kumar", subject:"Mathematics" },
    { id:2, name:"Priya", subject:"Science" },
    { id:3, name:"Raja", subject:"English" },
  ];

  const defaultStudents = students.length > 0 ? students : [
    { id:1, name:"Arun Kumar", rollNo:"CS001", department:"Computer Science", semester:"Semester 1" },
    { id:2, name:"Priya Devi", rollNo:"CS002", department:"Computer Science", semester:"Semester 1" },
    { id:3, name:"Ravi Raja", rollNo:"EC001", department:"Electronics", semester:"Semester 2" },
  ];

  const defaultClassrooms = classrooms.length > 0 ? classrooms : [
    { id:1, room:"Room 101", capacity:40, type:"Lecture Hall", status:"Available" },
    { id:2, room:"Room 102", capacity:30, type:"Lab", status:"Available" },
    { id:3, room:"Room 103", capacity:25, type:"Tutorial", status:"Occupied" },
  ];

  const getAttendancePercent = (studentId) => {
    const records = attendance.filter((a) => a.studentId === studentId);
    if (records.length === 0) return Math.floor(Math.random() * 30) + 65;
    const present = records.filter((r) => r.status === "Present").length;
    return Math.round((present / records.length) * 100);
  };

  const getTeacherClasses = (teacherName) => {
    const fromSchedule = schedules.filter((s) => s.teacher === teacherName).length;
    return fromSchedule || Math.floor(Math.random() * 5) + 3;
  };

  const tabBtn = (tab) => ({
    padding:"10px 16px", border:"none", cursor:"pointer",
    borderBottom: activeTab === tab ? "3px solid #1a73e8" : "3px solid transparent",
    backgroundColor:"transparent", fontWeight: activeTab === tab ? "600" : "400",
    color: activeTab === tab ? "#1a73e8" : "#666", fontSize:"13px"
  });

  const ProgressBar = ({ value, color }) => (
    <div style={{ backgroundColor:"#f0f0f0", borderRadius:"4px", height:"10px", width:"100%", overflow:"hidden" }}>
      <div style={{ width:`${value}%`, backgroundColor: color || (value >= 75 ? "#34a853" : value >= 50 ? "#f9ab00" : "#ea4335"), height:"10px", borderRadius:"4px", transition:"width 0.5s" }} />
    </div>
  );

  return (
    <div style={{ backgroundColor:"#f0f2f5", minHeight:"100vh", padding:"24px" }}>

      {/* Header */}
      <div style={{ backgroundColor:"#1a73e8", borderRadius:"12px", padding:"24px", color:"white", marginBottom:"24px" }}>
        <h1 style={{ margin:"0 0 8px" }}>📊 Reports & Analytics</h1>
        <p style={{ margin:0, opacity:0.9 }}>Attendance, Workload, Classroom & Student Reports</p>
      </div>

      {/* Summary Stats */}
      <div style={{ display:"flex", gap:"16px", marginBottom:"24px", flexWrap:"wrap" }}>
        {[
          { label:"Total Students", value:defaultStudents.length, color:"#e91e63", icon:"🎓" },
          { label:"Total Teachers", value:defaultTeachers.length, color:"#1a73e8", icon:"👨‍🏫" },
          { label:"Total Classes", value:schedules.length || 5, color:"#34a853", icon:"📅" },
          { label:"Classrooms", value:defaultClassrooms.length, color:"#9c27b0", icon:"🏛️" },
          { label:"Subjects", value:subjects.length || 4, color:"#f9ab00", icon:"📚" },
        ].map((s) => (
          <div key={s.label} style={{ backgroundColor:s.color, borderRadius:"12px", padding:"20px", color:"white", flex:1, minWidth:"120px", textAlign:"center" }}>
            <div style={{ fontSize:"24px", marginBottom:"4px" }}>{s.icon}</div>
            <div style={{ fontSize:"26px", fontWeight:"700", color: s.color==="#f9ab00"?"#333":"white" }}>{s.value}</div>
            <div style={{ fontSize:"12px", color: s.color==="#f9ab00"?"#333":"white" }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ backgroundColor:"white", borderRadius:"12px", boxShadow:"0 2px 8px rgba(0,0,0,0.08)", overflow:"hidden" }}>
        <div style={{ display:"flex", borderBottom:"1px solid #eee", padding:"0 16px", overflowX:"auto" }}>
          <button style={tabBtn("attendance")} onClick={() => setActiveTab("attendance")}>📋 Attendance</button>
          <button style={tabBtn("teacher")} onClick={() => setActiveTab("teacher")}>👨‍🏫 Teacher Workload</button>
          <button style={tabBtn("classroom")} onClick={() => setActiveTab("classroom")}>🏛️ Classroom Usage</button>
          <button style={tabBtn("student")} onClick={() => setActiveTab("student")}>🎓 Student Performance</button>
        </div>

        <div style={{ padding:"24px" }}>

          {/* Attendance Report */}
          {activeTab === "attendance" && (
            <div>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"20px", flexWrap:"wrap", gap:"10px" }}>
                <h3 style={{ margin:0 }}>📋 Attendance Report</h3>
                <div style={{ display:"flex", gap:"10px" }}>
                  <div style={{ backgroundColor:"#e8f5e9", padding:"8px 16px", borderRadius:"8px", textAlign:"center" }}>
                    <div style={{ fontWeight:"700", color:"#2e7d32", fontSize:"18px" }}>
                      {attendance.length > 0 ? Math.round(attendance.filter((a)=>a.status==="Present").length/attendance.length*100) : 78}%
                    </div>
                    <div style={{ fontSize:"12px", color:"#555" }}>Avg Attendance</div>
                  </div>
                  <div style={{ backgroundColor:"#ffebee", padding:"8px 16px", borderRadius:"8px", textAlign:"center" }}>
                    <div style={{ fontWeight:"700", color:"#c62828", fontSize:"18px" }}>
                      {defaultStudents.filter((s) => getAttendancePercent(s.id) < 75).length}
                    </div>
                    <div style={{ fontSize:"12px", color:"#555" }}>Low Attendance</div>
                  </div>
                </div>
              </div>

              <table style={{ width:"100%", borderCollapse:"collapse" }}>
                <thead>
                  <tr style={{ backgroundColor:"#f8f9fa" }}>
                    <th style={{ padding:"12px", textAlign:"left", fontSize:"13px", borderBottom:"2px solid #eee" }}>Student</th>
                    <th style={{ padding:"12px", textAlign:"left", fontSize:"13px", borderBottom:"2px solid #eee" }}>Roll No</th>
                    <th style={{ padding:"12px", textAlign:"left", fontSize:"13px", borderBottom:"2px solid #eee" }}>Department</th>
                    <th style={{ padding:"12px", textAlign:"left", fontSize:"13px", borderBottom:"2px solid #eee" }}>Attendance %</th>
                    <th style={{ padding:"12px", textAlign:"left", fontSize:"13px", borderBottom:"2px solid #eee" }}>Progress</th>
                    <th style={{ padding:"12px", textAlign:"left", fontSize:"13px", borderBottom:"2px solid #eee" }}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {defaultStudents.map((s) => {
                    const percent = getAttendancePercent(s.id);
                    return (
                      <tr key={s.id} style={{ borderBottom:"1px solid #f0f0f0" }}>
                        <td style={{ padding:"12px", fontSize:"13px", fontWeight:"500" }}>🎓 {s.name}</td>
                        <td style={{ padding:"12px", fontSize:"13px", color:"#1a73e8" }}>{s.rollNo}</td>
                        <td style={{ padding:"12px", fontSize:"13px", color:"#666" }}>{s.department}</td>
                        <td style={{ padding:"12px", fontSize:"16px", fontWeight:"700", color: percent>=75?"#34a853":percent>=50?"#f9ab00":"#ea4335" }}>{percent}%</td>
                        <td style={{ padding:"12px", width:"150px" }}><ProgressBar value={percent} /></td>
                        <td style={{ padding:"12px" }}>
                          <span style={{ padding:"4px 12px", borderRadius:"12px", fontSize:"12px", backgroundColor: percent>=75?"#e8f5e9":percent>=50?"#fff3e0":"#ffebee", color: percent>=75?"#2e7d32":percent>=50?"#e65100":"#c62828" }}>
                            {percent >= 75 ? "✅ Good" : percent >= 50 ? "⚠️ Average" : "❌ Low"}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>

              {/* Attendance by Subject */}
              <h4 style={{ marginTop:"24px", marginBottom:"12px" }}>📚 Subject-wise Attendance</h4>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(200px, 1fr))", gap:"12px" }}>
                {["Mathematics","Physics","Chemistry","Computer Science","English"].map((sub, i) => {
                  const pct = [82, 75, 68, 90, 78][i];
                  return (
                    <div key={sub} style={{ backgroundColor:"#f8f9fa", borderRadius:"10px", padding:"16px" }}>
                      <p style={{ margin:"0 0 8px", fontWeight:"500", fontSize:"13px" }}>{sub}</p>
                      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"6px" }}>
                        <span style={{ fontSize:"12px", color:"#666" }}>Attendance</span>
                        <span style={{ fontSize:"14px", fontWeight:"700", color: pct>=75?"#34a853":"#f9ab00" }}>{pct}%</span>
                      </div>
                      <ProgressBar value={pct} />
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Teacher Workload */}
          {activeTab === "teacher" && (
            <div>
              <h3 style={{ marginBottom:"20px" }}>👨‍🏫 Teacher Workload Report</h3>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(280px, 1fr))", gap:"16px", marginBottom:"24px" }}>
                {defaultTeachers.map((t) => {
                  const classes = getTeacherClasses(t.name);
                  const maxClasses = 10;
                  const workloadPct = Math.round((classes / maxClasses) * 100);
                  const workloadColor = workloadPct > 80 ? "#ea4335" : workloadPct > 50 ? "#f9ab00" : "#34a853";
                  return (
                    <div key={t.id} style={{ backgroundColor:"white", borderRadius:"12px", padding:"20px", border:"1px solid #eee", boxShadow:"0 2px 6px rgba(0,0,0,0.05)" }}>
                      <div style={{ display:"flex", alignItems:"center", gap:"12px", marginBottom:"16px" }}>
                        <div style={{ width:"46px", height:"46px", borderRadius:"50%", backgroundColor:"#e8f0fe", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"20px" }}>👨‍🏫</div>
                        <div>
                          <h4 style={{ margin:0 }}>{t.name}</h4>
                          <span style={{ fontSize:"12px", color:"#1a73e8" }}>{t.subject}</span>
                        </div>
                      </div>
                      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"10px", marginBottom:"14px" }}>
                        {[
                          { label:"Classes/Week", value:classes },
                          { label:"Hours/Week", value:classes * 1 },
                          { label:"Students", value:Math.floor(Math.random()*20)+20 },
                          { label:"Subjects", value:Math.floor(Math.random()*2)+1 },
                        ].map((item) => (
                          <div key={item.label} style={{ backgroundColor:"#f8f9fa", borderRadius:"8px", padding:"10px", textAlign:"center" }}>
                            <div style={{ fontSize:"18px", fontWeight:"700", color:"#333" }}>{item.value}</div>
                            <div style={{ fontSize:"11px", color:"#666" }}>{item.label}</div>
                          </div>
                        ))}
                      </div>
                      <div style={{ marginBottom:"8px", display:"flex", justifyContent:"space-between" }}>
                        <span style={{ fontSize:"13px", color:"#555" }}>Workload</span>
                        <span style={{ fontSize:"13px", fontWeight:"600", color:workloadColor }}>{workloadPct}%</span>
                      </div>
                      <ProgressBar value={workloadPct} color={workloadColor} />
                      <div style={{ marginTop:"10px", textAlign:"center" }}>
                        <span style={{ fontSize:"12px", padding:"3px 12px", borderRadius:"12px", backgroundColor: workloadPct>80?"#ffebee":workloadPct>50?"#fff3e0":"#e8f5e9", color: workloadPct>80?"#c62828":workloadPct>50?"#e65100":"#2e7d32" }}>
                          {workloadPct > 80 ? "🔴 Overloaded" : workloadPct > 50 ? "🟡 Moderate" : "🟢 Normal"}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Weekly Distribution */}
              <h4 style={{ marginBottom:"12px" }}>📅 Weekly Class Distribution</h4>
              <table style={{ width:"100%", borderCollapse:"collapse" }}>
                <thead>
                  <tr style={{ backgroundColor:"#f8f9fa" }}>
                    <th style={{ padding:"10px 12px", textAlign:"left", fontSize:"13px", borderBottom:"2px solid #eee" }}>Teacher</th>
                    {["Mon","Tue","Wed","Thu","Fri","Sat"].map((d) => (
                      <th key={d} style={{ padding:"10px 12px", textAlign:"center", fontSize:"13px", borderBottom:"2px solid #eee" }}>{d}</th>
                    ))}
                    <th style={{ padding:"10px 12px", textAlign:"center", fontSize:"13px", borderBottom:"2px solid #eee" }}>Total</th>
                  </tr>
                </thead>
                <tbody>
                  {defaultTeachers.map((t) => {
                    const dayCounts = [1,2,1,2,1,0].map((c) => c + Math.floor(Math.random()*2));
                    const total = dayCounts.reduce((a,b)=>a+b,0);
                    return (
                      <tr key={t.id} style={{ borderBottom:"1px solid #f0f0f0" }}>
                        <td style={{ padding:"10px 12px", fontSize:"13px", fontWeight:"500" }}>{t.name}</td>
                        {dayCounts.map((c, i) => (
                          <td key={i} style={{ padding:"10px 12px", textAlign:"center" }}>
                            <span style={{ padding:"3px 10px", borderRadius:"12px", fontSize:"13px", backgroundColor: c>2?"#ffebee":c>0?"#e8f0fe":"#f5f5f5", color: c>2?"#c62828":c>0?"#1a73e8":"#999" }}>{c}</span>
                          </td>
                        ))}
                        <td style={{ padding:"10px 12px", textAlign:"center", fontWeight:"700", color:"#1a73e8" }}>{total}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* Classroom Usage */}
          {activeTab === "classroom" && (
            <div>
              <h3 style={{ marginBottom:"20px" }}>🏛️ Classroom Usage Report</h3>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(260px, 1fr))", gap:"16px", marginBottom:"24px" }}>
                {defaultClassrooms.map((c) => {
                  const usage = Math.floor(Math.random()*40)+40;
                  const usageColor = usage>80?"#ea4335":usage>60?"#f9ab00":"#34a853";
                  return (
                    <div key={c.id} style={{ backgroundColor:"white", borderRadius:"12px", padding:"20px", border:"1px solid #eee", boxShadow:"0 2px 6px rgba(0,0,0,0.05)" }}>
                      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"start", marginBottom:"14px" }}>
                        <div>
                          <h4 style={{ margin:"0 0 4px" }}>🏛️ {c.room}</h4>
                          <span style={{ fontSize:"12px", color:"#666" }}>{c.type}</span>
                        </div>
                        <span style={{ fontSize:"12px", padding:"3px 10px", borderRadius:"12px", backgroundColor:c.status==="Available"?"#e8f5e9":"#ffebee", color:c.status==="Available"?"#2e7d32":"#c62828" }}>{c.status}</span>
                      </div>
                      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"8px", marginBottom:"14px" }}>
                        <div style={{ backgroundColor:"#f8f9fa", borderRadius:"8px", padding:"10px", textAlign:"center" }}>
                          <div style={{ fontSize:"18px", fontWeight:"700" }}>{c.capacity}</div>
                          <div style={{ fontSize:"11px", color:"#666" }}>Capacity</div>
                        </div>
                        <div style={{ backgroundColor:"#f8f9fa", borderRadius:"8px", padding:"10px", textAlign:"center" }}>
                          <div style={{ fontSize:"18px", fontWeight:"700", color:usageColor }}>{usage}%</div>
                          <div style={{ fontSize:"11px", color:"#666" }}>Usage</div>
                        </div>
                      </div>
                      <div style={{ marginBottom:"8px", display:"flex", justifyContent:"space-between" }}>
                        <span style={{ fontSize:"13px", color:"#555" }}>Utilization</span>
                        <span style={{ fontSize:"13px", fontWeight:"600", color:usageColor }}>{usage}%</span>
                      </div>
                      <ProgressBar value={usage} color={usageColor} />
                      <div style={{ marginTop:"12px", fontSize:"13px", color:"#666" }}>
                        <p style={{ margin:"3px 0" }}>📅 Classes/Week: {Math.floor(usage/10)}</p>
                        <p style={{ margin:"3px 0" }}>⏱️ Hours Used: {Math.floor(usage/5)} hrs</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Usage Table */}
              <h4 style={{ marginBottom:"12px" }}>📊 Daily Usage Summary</h4>
              <table style={{ width:"100%", borderCollapse:"collapse" }}>
                <thead>
                  <tr style={{ backgroundColor:"#f8f9fa" }}>
                    <th style={{ padding:"10px 12px", textAlign:"left", fontSize:"13px", borderBottom:"2px solid #eee" }}>Room</th>
                    {["Mon","Tue","Wed","Thu","Fri","Sat"].map((d) => (
                      <th key={d} style={{ padding:"10px 12px", textAlign:"center", fontSize:"13px", borderBottom:"2px solid #eee" }}>{d}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {defaultClassrooms.map((c) => (
                    <tr key={c.id} style={{ borderBottom:"1px solid #f0f0f0" }}>
                      <td style={{ padding:"10px 12px", fontSize:"13px", fontWeight:"500" }}>{c.room}</td>
                      {[0,1,2,3,4,5].map((i) => {
                        const status = ["Free","Busy","Free","Busy","Free","Free"][i];
                        const rand = Math.random() > 0.4 ? "Busy":"Free";
                        return (
                          <td key={i} style={{ padding:"10px 12px", textAlign:"center" }}>
                            <span style={{ padding:"3px 10px", borderRadius:"12px", fontSize:"12px", backgroundColor:rand==="Busy"?"#ffebee":"#e8f5e9", color:rand==="Busy"?"#c62828":"#2e7d32" }}>{rand}</span>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Student Performance */}
          {activeTab === "student" && (
            <div>
              <h3 style={{ marginBottom:"20px" }}>🎓 Student Performance Overview</h3>

              {/* Performance Cards */}
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(280px, 1fr))", gap:"16px", marginBottom:"24px" }}>
                {defaultStudents.map((s) => {
                  const attendance = getAttendancePercent(s.id);
                  const performance = Math.floor(Math.random()*30)+65;
                  const grade = performance>=90?"A+":performance>=80?"A":performance>=70?"B":performance>=60?"C":"D";
                  const gradeColor = performance>=80?"#34a853":performance>=60?"#f9ab00":"#ea4335";
                  return (
                    <div key={s.id} style={{ backgroundColor:"white", borderRadius:"12px", padding:"20px", border:"1px solid #eee", boxShadow:"0 2px 6px rgba(0,0,0,0.05)" }}>
                      <div style={{ display:"flex", alignItems:"center", gap:"12px", marginBottom:"16px" }}>
                        <div style={{ width:"46px", height:"46px", borderRadius:"50%", backgroundColor:"#fce4ec", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"20px" }}>🎓</div>
                        <div style={{ flex:1 }}>
                          <h4 style={{ margin:0, fontSize:"14px" }}>{s.name}</h4>
                          <span style={{ fontSize:"12px", color:"#c2185b" }}>{s.rollNo} • {s.department}</span>
                        </div>
                        <div style={{ width:"40px", height:"40px", borderRadius:"50%", backgroundColor:gradeColor, display:"flex", alignItems:"center", justifyContent:"center", color:"white", fontWeight:"700", fontSize:"14px" }}>{grade}</div>
                      </div>

                      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"8px", marginBottom:"14px" }}>
                        {[
                          { label:"Attendance", value:`${attendance}%`, color: attendance>=75?"#34a853":"#ea4335" },
                          { label:"Performance", value:`${performance}%`, color: gradeColor },
                          { label:"Semester", value:s.semester?.replace("Semester ","S"), color:"#1a73e8" },
                          { label:"Grade", value:grade, color:gradeColor },
                        ].map((item) => (
                          <div key={item.label} style={{ backgroundColor:"#f8f9fa", borderRadius:"8px", padding:"10px", textAlign:"center" }}>
                            <div style={{ fontSize:"16px", fontWeight:"700", color:item.color }}>{item.value}</div>
                            <div style={{ fontSize:"11px", color:"#666" }}>{item.label}</div>
                          </div>
                        ))}
                      </div>

                      <div style={{ marginBottom:"6px", display:"flex", justifyContent:"space-between" }}>
                        <span style={{ fontSize:"12px", color:"#555" }}>Overall Progress</span>
                        <span style={{ fontSize:"12px", fontWeight:"600", color:gradeColor }}>{Math.round((attendance+performance)/2)}%</span>
                      </div>
                      <ProgressBar value={Math.round((attendance+performance)/2)} color={gradeColor} />
                    </div>
                  );
                })}
              </div>

              {/* Department Summary */}
              <h4 style={{ marginBottom:"12px" }}>🏢 Department-wise Summary</h4>
              <table style={{ width:"100%", borderCollapse:"collapse" }}>
                <thead>
                  <tr style={{ backgroundColor:"#f8f9fa" }}>
                    {["Department","Students","Avg Attendance","Avg Performance","Status"].map((h) => (
                      <th key={h} style={{ padding:"10px 12px", textAlign:"left", fontSize:"13px", borderBottom:"2px solid #eee" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {["Computer Science","Electronics","Mechanical","Civil"].map((dept, i) => {
                    const count = defaultStudents.filter((s) => s.department === dept).length;
                    const avg = [82,75,68,79][i];
                    const perf = [85,72,70,77][i];
                    return (
                      <tr key={dept} style={{ borderBottom:"1px solid #f0f0f0" }}>
                        <td style={{ padding:"10px 12px", fontSize:"13px", fontWeight:"500" }}>🏢 {dept}</td>
                        <td style={{ padding:"10px 12px", fontSize:"13px" }}>{count || Math.floor(Math.random()*10)+5}</td>
                        <td style={{ padding:"10px 12px", fontSize:"13px", color: avg>=75?"#34a853":"#f9ab00", fontWeight:"600" }}>{avg}%</td>
                        <td style={{ padding:"10px 12px", fontSize:"13px", color: perf>=80?"#34a853":"#f9ab00", fontWeight:"600" }}>{perf}%</td>
                        <td style={{ padding:"10px 12px" }}>
                          <span style={{ padding:"3px 12px", borderRadius:"12px", fontSize:"12px", backgroundColor: avg>=75?"#e8f5e9":"#fff3e0", color: avg>=75?"#2e7d32":"#e65100" }}>
                            {avg >= 75 ? "✅ Good" : "⚠️ Needs Attention"}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Reports;