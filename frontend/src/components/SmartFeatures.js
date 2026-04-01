import React, { useState, useEffect } from "react";

function SmartFeatures() {
  const [activeTab, setActiveTab] = useState("timetable");
  const [classrooms, setClassrooms] = useState(() => {
    const saved = localStorage.getItem("classrooms");
    return saved ? JSON.parse(saved) : [
      { id:1, room:"Room 101", capacity:40, type:"Lecture Hall", status:"Available" },
      { id:2, room:"Room 102", capacity:30, type:"Lab", status:"Occupied" },
      { id:3, room:"Room 103", capacity:25, type:"Tutorial", status:"Available" },
      { id:4, room:"Lab 1", capacity:20, type:"Lab", status:"Available" },
    ];
  });

  const [notifications, setNotifications] = useState([]);
  const [calendarEvents, setCalendarEvents] = useState([
    { id:1, title:"Math Class", date:"2026-03-28", time:"9:00 AM", type:"class", color:"#1a73e8" },
    { id:2, title:"Physics Lab", date:"2026-03-28", time:"11:00 AM", type:"lab", color:"#34a853" },
    { id:3, title:"Chemistry Exam", date:"2026-04-05", time:"10:00 AM", type:"exam", color:"#ea4335" },
    { id:4, title:"Holiday - Annual Day", date:"2026-04-10", time:"All Day", type:"holiday", color:"#f9ab00" },
    { id:5, title:"CS Project Submission", date:"2026-04-15", time:"5:00 PM", type:"assignment", color:"#9c27b0" },
  ]);

  const [aiSuggestions, setAiSuggestions] = useState([]);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [showNotifModal, setShowNotifModal] = useState(false);
  const [showEventModal, setShowEventModal] = useState(false);
  const [newEvent, setNewEvent] = useState({ title:"", date:"", time:"", type:"class", color:"#1a73e8" });
  const [newNotif, setNewNotif] = useState({ title:"", message:"", type:"push" });
  const [realTimeUpdates, setRealTimeUpdates] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(new Date().toLocaleTimeString());

  // Real-time availability simulation
  useEffect(() => {
    if (!realTimeUpdates) return;
    const interval = setInterval(() => {
      setLastUpdated(new Date().toLocaleTimeString());
      // Randomly toggle some rooms for demo
      setClassrooms((prev) => prev.map((c) => ({
        ...c,
        status: Math.random() > 0.7 ? (c.status === "Available" ? "Occupied" : "Available") : c.status
      })));
    }, 10000);
    return () => clearInterval(interval);
  }, [realTimeUpdates]);

  // AI Optimization
  const runAIOptimization = () => {
    setIsOptimizing(true);
    setAiSuggestions([]);
    setTimeout(() => {
      setAiSuggestions([
        { id:1, type:"conflict", priority:"High", suggestion:"Move Mathematics class from Monday 9AM to Tuesday 10AM to avoid teacher overlap", impact:"Reduces conflicts by 40%", icon:"⚠️" },
        { id:2, type:"room", priority:"Medium", suggestion:"Room 102 is underutilized on Wednesdays. Schedule 2 more classes to optimize usage", impact:"Improves room utilization by 25%", icon:"🏛️" },
        { id:3, type:"teacher", priority:"Low", suggestion:"Kumar sir has 8 classes on Monday. Distribute 2 classes to Friday for better workload balance", impact:"Reduces teacher overload by 30%", icon:"👨‍🏫" },
        { id:4, type:"student", priority:"Medium", suggestion:"Semester 1 students have back-to-back classes from 9AM-12PM. Add a 30 min break at 11AM", impact:"Improves student performance by 15%", icon:"🎓" },
        { id:5, type:"schedule", priority:"High", suggestion:"Chemistry and Physics labs are scheduled at the same time. Stagger by 1 hour", impact:"Eliminates 2 scheduling conflicts", icon:"📅" },
      ]);
      setIsOptimizing(false);
    }, 3000);
  };

  const sendMobileNotification = () => {
    if (!newNotif.title || !newNotif.message) { alert("Title and message required!"); return; }
    setNotifications([...notifications, {
      ...newNotif,
      id: Date.now(),
      time: new Date().toLocaleTimeString(),
      status: "Sent"
    }]);
    setNewNotif({ title:"", message:"", type:"push" });
    setShowNotifModal(false);
    alert("Notification sent! 📱✅");
  };

  const addCalendarEvent = () => {
    if (!newEvent.title || !newEvent.date) { alert("Title and date required!"); return; }
    setCalendarEvents([...calendarEvents, { ...newEvent, id:Date.now() }]);
    setNewEvent({ title:"", date:"", time:"", type:"class", color:"#1a73e8" });
    setShowEventModal(false);
  };

  const deleteEvent = (id) => setCalendarEvents(calendarEvents.filter((e) => e.id !== id));

  const availableRooms = classrooms.filter((c) => c.status === "Available").length;
  const occupiedRooms = classrooms.filter((c) => c.status === "Occupied").length;

  const tabBtn = (tab) => ({
    padding:"10px 16px", border:"none", cursor:"pointer",
    borderBottom: activeTab === tab ? "3px solid #1a73e8" : "3px solid transparent",
    backgroundColor:"transparent", fontWeight: activeTab === tab ? "600" : "400",
    color: activeTab === tab ? "#1a73e8" : "#666", fontSize:"13px"
  });

  const inp = { width:"100%", padding:"8px", borderRadius:"6px", border:"1px solid #ddd", fontSize:"14px", boxSizing:"border-box", marginBottom:"12px" };
  const modalOverlay = { position:"fixed", top:0, left:0, width:"100%", height:"100%", backgroundColor:"rgba(0,0,0,0.5)", display:"flex", justifyContent:"center", alignItems:"center", zIndex:1000 };

  const eventTypeConfig = {
    class:      { color:"#1a73e8", bg:"#e8f0fe", icon:"📅" },
    lab:        { color:"#34a853", bg:"#e8f5e9", icon:"🔬" },
    exam:       { color:"#ea4335", bg:"#ffebee", icon:"📝" },
    holiday:    { color:"#f9ab00", bg:"#fff3e0", icon:"🎉" },
    assignment: { color:"#9c27b0", bg:"#f3e5f5", icon:"📋" },
  };

  // Group events by date
  const groupedEvents = calendarEvents.reduce((groups, event) => {
    const date = event.date;
    if (!groups[date]) groups[date] = [];
    groups[date].push(event);
    return groups;
  }, {});

  return (
    <div style={{ backgroundColor:"#f0f2f5", minHeight:"100vh", padding:"24px" }}>

      {/* Header */}
      <div style={{ background:"linear-gradient(135deg, #1a73e8, #9c27b0)", borderRadius:"12px", padding:"24px", color:"white", marginBottom:"24px" }}>
        <h1 style={{ margin:"0 0 8px" }}>🤖 Advanced Smart Features</h1>
        <p style={{ margin:0, opacity:0.9 }}>AI Optimization • Real-time Availability • Mobile Alerts • Calendar</p>
      </div>

      {/* Stats */}
      <div style={{ display:"flex", gap:"16px", marginBottom:"24px", flexWrap:"wrap" }}>
        {[
          { label:"Available Rooms", value:availableRooms, color:"#34a853", icon:"✅" },
          { label:"Occupied Rooms", value:occupiedRooms, color:"#ea4335", icon:"🔴" },
          { label:"Calendar Events", value:calendarEvents.length, color:"#1a73e8", icon:"📅" },
          { label:"Notifications Sent", value:notifications.length, color:"#9c27b0", icon:"📱" },
          { label:"AI Suggestions", value:aiSuggestions.length, color:"#f9ab00", icon:"🤖" },
        ].map((s) => (
          <div key={s.label} style={{ backgroundColor:s.color, borderRadius:"12px", padding:"16px 20px", color:"white", flex:1, minWidth:"120px", textAlign:"center" }}>
            <div style={{ fontSize:"20px", marginBottom:"4px" }}>{s.icon}</div>
            <div style={{ fontSize:"24px", fontWeight:"700", color: s.color==="#f9ab00"?"#333":"white" }}>{s.value}</div>
            <div style={{ fontSize:"11px", color: s.color==="#f9ab00"?"#333":"white" }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ backgroundColor:"white", borderRadius:"12px", boxShadow:"0 2px 8px rgba(0,0,0,0.08)", overflow:"hidden" }}>
        <div style={{ display:"flex", borderBottom:"1px solid #eee", padding:"0 16px", overflowX:"auto" }}>
          <button style={tabBtn("timetable")} onClick={() => setActiveTab("timetable")}>🤖 AI Optimization</button>
          <button style={tabBtn("realtime")} onClick={() => setActiveTab("realtime")}>🔴 Real-time Rooms</button>
          <button style={tabBtn("mobile")} onClick={() => setActiveTab("mobile")}>📱 Mobile Alerts</button>
          <button style={tabBtn("calendar")} onClick={() => setActiveTab("calendar")}>📅 Calendar</button>
        </div>

        <div style={{ padding:"24px" }}>

          {/* AI Timetable Optimization */}
          {activeTab === "timetable" && (
            <div>
              <h3 style={{ marginBottom:"8px" }}>🤖 AI-based Timetable Optimization</h3>
              <p style={{ color:"#666", fontSize:"14px", marginBottom:"20px" }}>AI analyzes your timetable and suggests improvements to reduce conflicts and optimize resources.</p>

              {/* AI Control */}
              <div style={{ backgroundColor:"#f0f4ff", borderRadius:"12px", padding:"24px", marginBottom:"24px", textAlign:"center", border:"2px solid #c5d3f5" }}>
                <div style={{ fontSize:"56px", marginBottom:"12px" }}>{isOptimizing ? "⚙️":"🤖"}</div>
                <h3 style={{ margin:"0 0 8px", color:"#1a73e8" }}>
                  {isOptimizing ? "AI is analyzing your timetable..." : "AI Timetable Optimizer"}
                </h3>
                <p style={{ color:"#666", margin:"0 0 16px", fontSize:"14px" }}>
                  {isOptimizing ? "Please wait while AI processes schedules, rooms, and teacher data..." : "Click to analyze and get smart suggestions for your timetable"}
                </p>
                {isOptimizing ? (
                  <div style={{ display:"flex", justifyContent:"center", gap:"8px" }}>
                    {["Analyzing conflicts...","Checking rooms...","Optimizing teachers..."].map((step, i) => (
                      <span key={i} style={{ padding:"4px 12px", backgroundColor:"#e8f0fe", color:"#1a73e8", borderRadius:"12px", fontSize:"12px" }}>{step}</span>
                    ))}
                  </div>
                ) : (
                  <button onClick={runAIOptimization}
                    style={{ padding:"12px 32px", background:"linear-gradient(135deg, #1a73e8, #9c27b0)", color:"white", border:"none", borderRadius:"8px", cursor:"pointer", fontSize:"15px", fontWeight:"500" }}>
                    🚀 Run AI Optimization
                  </button>
                )}
              </div>

              {/* Suggestions */}
              {aiSuggestions.length > 0 && (
                <div>
                  <h4 style={{ marginBottom:"16px", color:"#333" }}>💡 AI Suggestions ({aiSuggestions.length})</h4>
                  {aiSuggestions.map((s) => (
                    <div key={s.id} style={{ backgroundColor:"white", borderRadius:"10px", padding:"16px", marginBottom:"12px", border:"1px solid #eee", borderLeft:`4px solid ${s.priority==="High"?"#ea4335":s.priority==="Medium"?"#f9ab00":"#34a853"}`, boxShadow:"0 2px 6px rgba(0,0,0,0.05)" }}>
                      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"start", marginBottom:"8px" }}>
                        <div style={{ display:"flex", gap:"10px", alignItems:"center" }}>
                          <span style={{ fontSize:"24px" }}>{s.icon}</span>
                          <div>
                            <span style={{ fontSize:"12px", padding:"2px 10px", borderRadius:"10px", backgroundColor: s.priority==="High"?"#ffebee":s.priority==="Medium"?"#fff3e0":"#e8f5e9", color: s.priority==="High"?"#c62828":s.priority==="Medium"?"#e65100":"#2e7d32", fontWeight:"600" }}>
                              {s.priority} Priority
                            </span>
                          </div>
                        </div>
                        <div style={{ display:"flex", gap:"6px" }}>
                          <button style={{ padding:"4px 12px", backgroundColor:"#e8f5e9", color:"#2e7d32", border:"none", borderRadius:"4px", cursor:"pointer", fontSize:"12px" }}>✅ Apply</button>
                          <button style={{ padding:"4px 12px", backgroundColor:"#ffebee", color:"#c62828", border:"none", borderRadius:"4px", cursor:"pointer", fontSize:"12px" }}>❌ Skip</button>
                        </div>
                      </div>
                      <p style={{ margin:"0 0 6px", fontSize:"14px", color:"#333", lineHeight:"1.5" }}>{s.suggestion}</p>
                      <p style={{ margin:0, fontSize:"12px", color:"#34a853", fontWeight:"500" }}>📈 Impact: {s.impact}</p>
                    </div>
                  ))}
                  <div style={{ display:"flex", gap:"10px", marginTop:"16px" }}>
                    <button style={{ flex:1, padding:"10px", backgroundColor:"#34a853", color:"white", border:"none", borderRadius:"8px", cursor:"pointer", fontWeight:"500" }}>✅ Apply All Suggestions</button>
                    <button onClick={() => setAiSuggestions([])} style={{ flex:1, padding:"10px", backgroundColor:"#f5f5f5", color:"#666", border:"none", borderRadius:"8px", cursor:"pointer" }}>Clear All</button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Real-time Classroom Availability */}
          {activeTab === "realtime" && (
            <div>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"20px", flexWrap:"wrap", gap:"10px" }}>
                <div>
                  <h3 style={{ margin:"0 0 4px" }}>🔴 Real-time Classroom Availability</h3>
                  <p style={{ margin:0, fontSize:"13px", color:"#666" }}>Last updated: {lastUpdated}</p>
                </div>
                <div style={{ display:"flex", alignItems:"center", gap:"10px" }}>
                  <span style={{ fontSize:"13px", color:"#555" }}>Auto-refresh:</span>
                  <div onClick={() => setRealTimeUpdates(!realTimeUpdates)}
                    style={{ width:"44px", height:"24px", borderRadius:"12px", backgroundColor: realTimeUpdates?"#34a853":"#ddd", cursor:"pointer", position:"relative", transition:"background 0.2s" }}>
                    <div style={{ width:"20px", height:"20px", borderRadius:"50%", backgroundColor:"white", position:"absolute", top:"2px", left: realTimeUpdates?"22px":"2px", transition:"left 0.2s", boxShadow:"0 1px 3px rgba(0,0,0,0.3)" }} />
                  </div>
                  <span style={{ fontSize:"13px", color: realTimeUpdates?"#34a853":"#999", fontWeight:"500" }}>{realTimeUpdates?"ON":"OFF"}</span>
                </div>
              </div>

              {/* Room Status Grid */}
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(240px, 1fr))", gap:"16px", marginBottom:"24px" }}>
                {classrooms.map((c) => (
                  <div key={c.id} style={{ backgroundColor:"white", borderRadius:"12px", padding:"20px", border:`2px solid ${c.status==="Available"?"#34a853":"#ea4335"}`, boxShadow:"0 2px 8px rgba(0,0,0,0.06)" }}>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"start", marginBottom:"12px" }}>
                      <div>
                        <h4 style={{ margin:"0 0 4px" }}>🏛️ {c.room}</h4>
                        <span style={{ fontSize:"12px", color:"#666" }}>{c.type}</span>
                      </div>
                      <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:"4px" }}>
                        <div style={{ width:"16px", height:"16px", borderRadius:"50%", backgroundColor:c.status==="Available"?"#34a853":"#ea4335", boxShadow:`0 0 8px ${c.status==="Available"?"#34a853":"#ea4335"}` }} />
                        <span style={{ fontSize:"11px", fontWeight:"600", color:c.status==="Available"?"#34a853":"#ea4335" }}>{c.status}</span>
                      </div>
                    </div>
                    <div style={{ fontSize:"13px", color:"#555" }}>
                      <p style={{ margin:"4px 0" }}>👥 Capacity: {c.capacity} students</p>
                      <p style={{ margin:"4px 0" }}>🕐 Next free: {c.status==="Occupied"?"2:00 PM":"Now"}</p>
                    </div>
                    <div style={{ marginTop:"12px", padding:"8px", borderRadius:"8px", backgroundColor:c.status==="Available"?"#e8f5e9":"#ffebee", textAlign:"center" }}>
                      <span style={{ fontSize:"13px", fontWeight:"600", color:c.status==="Available"?"#2e7d32":"#c62828" }}>
                        {c.status === "Available" ? "✅ Ready to Use" : "🔴 Currently in Use"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Availability Timeline */}
              <h4 style={{ marginBottom:"12px" }}>⏱️ Today's Availability Timeline</h4>
              <div style={{ backgroundColor:"#f8f9fa", borderRadius:"10px", padding:"16px", overflowX:"auto" }}>
                <table style={{ width:"100%", borderCollapse:"collapse", minWidth:"600px" }}>
                  <thead>
                    <tr>
                      <th style={{ padding:"8px 12px", textAlign:"left", fontSize:"13px", color:"#555" }}>Room</th>
                      {["9AM","10AM","11AM","12PM","1PM","2PM","3PM","4PM"].map((t) => (
                        <th key={t} style={{ padding:"8px", textAlign:"center", fontSize:"12px", color:"#555" }}>{t}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {classrooms.map((c) => (
                      <tr key={c.id}>
                        <td style={{ padding:"8px 12px", fontSize:"13px", fontWeight:"500" }}>{c.room}</td>
                        {[0,1,2,3,4,5,6,7].map((i) => {
                          const isOccupied = Math.random() > 0.5;
                          return (
                            <td key={i} style={{ padding:"4px" }}>
                              <div style={{ height:"28px", borderRadius:"4px", backgroundColor: isOccupied?"#ffcdd2":"#c8e6c9", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"11px", color: isOccupied?"#c62828":"#2e7d32" }}>
                                {isOccupied ? "Busy":"Free"}
                              </div>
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

          {/* Mobile Notifications */}
          {activeTab === "mobile" && (
            <div>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"20px" }}>
                <h3 style={{ margin:0 }}>📱 Mobile Notification Integration</h3>
                <button onClick={() => setShowNotifModal(true)}
                  style={{ padding:"8px 20px", backgroundColor:"#9c27b0", color:"white", border:"none", borderRadius:"6px", cursor:"pointer" }}>
                  + Send Notification
                </button>
              </div>

              {/* Notification Types */}
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(220px, 1fr))", gap:"16px", marginBottom:"24px" }}>
                {[
                  { type:"Push Notification", icon:"📲", desc:"Instant alerts to mobile app", color:"#1a73e8", count:12 },
                  { type:"SMS Alert", icon:"💬", desc:"Text messages to phone", color:"#34a853", count:5 },
                  { type:"Email Alert", icon:"📧", desc:"Email notifications", color:"#ea4335", count:8 },
                  { type:"WhatsApp", icon:"📱", desc:"WhatsApp group messages", color:"#25D366", count:3 },
                ].map((n) => (
                  <div key={n.type} style={{ backgroundColor:"white", borderRadius:"12px", padding:"20px", border:"1px solid #eee", textAlign:"center" }}>
                    <div style={{ fontSize:"36px", marginBottom:"8px" }}>{n.icon}</div>
                    <h4 style={{ margin:"0 0 4px", fontSize:"14px" }}>{n.type}</h4>
                    <p style={{ margin:"0 0 10px", fontSize:"12px", color:"#666" }}>{n.desc}</p>
                    <div style={{ fontSize:"20px", fontWeight:"700", color:n.color, marginBottom:"8px" }}>{n.count} sent</div>
                    <button style={{ padding:"6px 16px", backgroundColor:n.color, color:"white", border:"none", borderRadius:"6px", cursor:"pointer", fontSize:"12px" }}>
                      Send Now
                    </button>
                  </div>
                ))}
              </div>

              {/* Sent Notifications */}
              <h4 style={{ marginBottom:"12px" }}>📋 Sent Notifications</h4>
              {notifications.length === 0 ? (
                <div style={{ textAlign:"center", padding:"32px", backgroundColor:"#f8f9fa", borderRadius:"10px", color:"#666" }}>
                  <div style={{ fontSize:"40px", marginBottom:"8px" }}>📭</div>
                  <p style={{ margin:0 }}>No notifications sent yet! Click "Send Notification" to start.</p>
                </div>
              ) : (
                notifications.map((n) => (
                  <div key={n.id} style={{ backgroundColor:"white", borderRadius:"10px", padding:"16px", marginBottom:"10px", border:"1px solid #eee", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                    <div>
                      <h4 style={{ margin:"0 0 4px", fontSize:"14px" }}>{n.title}</h4>
                      <p style={{ margin:"0 0 4px", fontSize:"13px", color:"#555" }}>{n.message}</p>
                      <span style={{ fontSize:"12px", color:"#999" }}>📱 {n.type} • {n.time}</span>
                    </div>
                    <span style={{ padding:"4px 12px", borderRadius:"12px", backgroundColor:"#e8f5e9", color:"#2e7d32", fontSize:"12px", whiteSpace:"nowrap" }}>✅ {n.status}</span>
                  </div>
                ))
              )}
            </div>
          )}

          {/* Calendar Integration */}
          {activeTab === "calendar" && (
            <div>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"20px" }}>
                <h3 style={{ margin:0 }}>📅 Calendar Integration</h3>
                <button onClick={() => setShowEventModal(true)}
                  style={{ padding:"8px 20px", backgroundColor:"#1a73e8", color:"white", border:"none", borderRadius:"6px", cursor:"pointer" }}>
                  + Add Event
                </button>
              </div>

              {/* Event Type Legend */}
              <div style={{ display:"flex", gap:"10px", marginBottom:"20px", flexWrap:"wrap" }}>
                {Object.entries(eventTypeConfig).map(([type, config]) => (
                  <span key={type} style={{ padding:"4px 12px", borderRadius:"16px", fontSize:"12px", backgroundColor:config.bg, color:config.color, fontWeight:"500" }}>
                    {config.icon} {type.charAt(0).toUpperCase()+type.slice(1)}
                  </span>
                ))}
              </div>

              {/* Calendar Events by Date */}
              {Object.entries(groupedEvents).sort().map(([date, events]) => (
                <div key={date} style={{ marginBottom:"16px" }}>
                  <h4 style={{ margin:"0 0 8px", fontSize:"14px", color:"#555", padding:"6px 12px", backgroundColor:"#f0f2f5", borderRadius:"6px" }}>
                    📅 {new Date(date).toLocaleDateString("en-IN", { weekday:"long", year:"numeric", month:"long", day:"numeric" })}
                  </h4>
                  {events.map((e) => {
                    const tc = eventTypeConfig[e.type] || eventTypeConfig.class;
                    return (
                      <div key={e.id} style={{ display:"flex", alignItems:"center", gap:"12px", padding:"12px 16px", backgroundColor:"white", borderRadius:"8px", marginBottom:"6px", border:"1px solid #eee", borderLeft:`4px solid ${e.color}` }}>
                        <div style={{ width:"36px", height:"36px", borderRadius:"50%", backgroundColor:tc.bg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"16px", flexShrink:0 }}>
                          {tc.icon}
                        </div>
                        <div style={{ flex:1 }}>
                          <h4 style={{ margin:0, fontSize:"14px" }}>{e.title}</h4>
                          <span style={{ fontSize:"12px", color:"#666" }}>🕐 {e.time}</span>
                        </div>
                        <div style={{ display:"flex", gap:"6px" }}>
                          <span style={{ padding:"3px 10px", borderRadius:"10px", fontSize:"12px", backgroundColor:tc.bg, color:tc.color }}>{e.type}</span>
                          <button onClick={() => deleteEvent(e.id)}
                            style={{ padding:"3px 10px", backgroundColor:"#ffebee", color:"#c62828", border:"none", borderRadius:"4px", cursor:"pointer", fontSize:"12px" }}>
                            🗑️
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Send Notification Modal */}
      {showNotifModal && (
        <div style={modalOverlay}>
          <div style={{ backgroundColor:"white", padding:"30px", borderRadius:"12px", width:"420px" }}>
            <h3 style={{ marginBottom:"20px" }}>📱 Send Mobile Notification</h3>
            <label>Type</label>
            <select style={inp} value={newNotif.type} onChange={(e) => setNewNotif({ ...newNotif, type:e.target.value })}>
              <option value="push">📲 Push Notification</option>
              <option value="sms">💬 SMS Alert</option>
              <option value="email">📧 Email Alert</option>
              <option value="whatsapp">📱 WhatsApp</option>
            </select>
            <label>Title</label>
            <input style={inp} placeholder="Notification title" value={newNotif.title} onChange={(e) => setNewNotif({ ...newNotif, title:e.target.value })} />
            <label>Message</label>
            <textarea style={{ ...inp, height:"80px", resize:"vertical" }} placeholder="Message..." value={newNotif.message} onChange={(e) => setNewNotif({ ...newNotif, message:e.target.value })} />
            <div style={{ display:"flex", gap:"10px" }}>
              <button onClick={sendMobileNotification} style={{ flex:1, padding:"10px", backgroundColor:"#9c27b0", color:"white", border:"none", borderRadius:"6px", cursor:"pointer" }}>Send 📱</button>
              <button onClick={() => setShowNotifModal(false)} style={{ flex:1, padding:"10px", backgroundColor:"#999", color:"white", border:"none", borderRadius:"6px", cursor:"pointer" }}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Add Event Modal */}
      {showEventModal && (
        <div style={modalOverlay}>
          <div style={{ backgroundColor:"white", padding:"30px", borderRadius:"12px", width:"420px" }}>
            <h3 style={{ marginBottom:"20px" }}>📅 Add Calendar Event</h3>
            <label>Event Title</label>
            <input style={inp} placeholder="Event title" value={newEvent.title} onChange={(e) => setNewEvent({ ...newEvent, title:e.target.value })} />
            <label>Date</label>
            <input type="date" style={inp} value={newEvent.date} onChange={(e) => setNewEvent({ ...newEvent, date:e.target.value })} />
            <label>Time</label>
            <input style={inp} placeholder="e.g. 9:00 AM" value={newEvent.time} onChange={(e) => setNewEvent({ ...newEvent, time:e.target.value })} />
            <label>Event Type</label>
            <select style={inp} value={newEvent.type} onChange={(e) => setNewEvent({ ...newEvent, type:e.target.value })}>
              <option value="class">📅 Class</option>
              <option value="lab">🔬 Lab</option>
              <option value="exam">📝 Exam</option>
              <option value="holiday">🎉 Holiday</option>
              <option value="assignment">📋 Assignment</option>
            </select>
            <div style={{ display:"flex", gap:"10px" }}>
              <button onClick={addCalendarEvent} style={{ flex:1, padding:"10px", backgroundColor:"#1a73e8", color:"white", border:"none", borderRadius:"6px", cursor:"pointer" }}>Add Event</button>
              <button onClick={() => setShowEventModal(false)} style={{ flex:1, padding:"10px", backgroundColor:"#999", color:"white", border:"none", borderRadius:"6px", cursor:"pointer" }}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default SmartFeatures;