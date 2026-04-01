import React, { useState, useEffect } from "react";

function Notifications() {
  const [activeTab, setActiveTab] = useState("all");
  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem("notifications");
    return saved ? JSON.parse(saved) : [
      { id:1, type:"schedule", title:"Math Class Rescheduled", message:"Mathematics class moved from Monday 9AM to Tuesday 10AM", time:"2 mins ago", date:"2026-03-26", read:false, priority:"high" },
      { id:2, type:"alert", title:"Timetable Change Alert", message:"Physics lab shifted to Room 103 due to maintenance", time:"1 hour ago", date:"2026-03-26", read:false, priority:"high" },
      { id:3, type:"announcement", title:"Holiday Announcement", message:"College will remain closed on Friday due to Annual Day celebrations", time:"3 hours ago", date:"2026-03-26", read:true, priority:"medium" },
      { id:4, type:"schedule", title:"Extra Class Added", message:"Additional Chemistry class on Saturday 10AM in Room 102", time:"Yesterday", date:"2026-03-25", read:true, priority:"low" },
      { id:5, type:"announcement", title:"Exam Schedule Released", message:"Mid semester exams scheduled from April 10th to April 20th", time:"Yesterday", date:"2026-03-25", read:false, priority:"high" },
      { id:6, type:"alert", title:"Room Change Notice", message:"All classes in Room 101 moved to Seminar Hall for this week", time:"2 days ago", date:"2026-03-24", read:true, priority:"medium" },
    ];
  });

  const [showAddModal, setShowAddModal] = useState(false);
  const [newNotif, setNewNotif] = useState({ type:"announcement", title:"", message:"", priority:"medium" });
  const [searchText, setSearchText] = useState("");

  useEffect(() => { localStorage.setItem("notifications", JSON.stringify(notifications)); }, [notifications]);

  // Auto notification for schedule changes
  useEffect(() => {
    const schedules = JSON.parse(localStorage.getItem("schedules") || "[]");
    if (schedules.length > 0) {
      const autoNotif = {
        id: Date.now(),
        type: "schedule",
        title: "New Schedule Added",
        message: `${schedules.length} classes are scheduled this week`,
        time: "Just now",
        date: new Date().toISOString().split("T")[0],
        read: false,
        priority: "low"
      };
      const exists = notifications.find((n) => n.title === "New Schedule Added");
      if (!exists) setNotifications((prev) => [autoNotif, ...prev]);
    }
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const filteredNotifications = notifications.filter((n) => {
    const matchTab = activeTab === "all" || n.type === activeTab;
    const matchSearch = n.title.toLowerCase().includes(searchText.toLowerCase()) ||
                        n.message.toLowerCase().includes(searchText.toLowerCase());
    return matchTab && matchSearch;
  });

  const markRead = (id) => setNotifications(notifications.map((n) => n.id === id ? { ...n, read:true } : n));
  const markAllRead = () => setNotifications(notifications.map((n) => ({ ...n, read:true })));
  const deleteNotif = (id) => setNotifications(notifications.filter((n) => n.id !== id));
  const clearAll = () => { if (window.confirm("Clear all notifications?")) setNotifications([]); };

  const addNotification = () => {
    if (!newNotif.title || !newNotif.message) { alert("Title and message required!"); return; }
    setNotifications([{
      ...newNotif,
      id: Date.now(),
      time: "Just now",
      date: new Date().toISOString().split("T")[0],
      read: false
    }, ...notifications]);
    setNewNotif({ type:"announcement", title:"", message:"", priority:"medium" });
    setShowAddModal(false);
  };

  const typeConfig = {
    schedule: { icon:"📅", color:"#1a73e8", bg:"#e8f0fe", label:"Schedule" },
    alert:    { icon:"⚠️", color:"#ea4335", bg:"#ffebee", label:"Alert" },
    announcement: { icon:"📢", color:"#34a853", bg:"#e8f5e9", label:"Announcement" },
  };

  const priorityConfig = {
    high:   { color:"#ea4335", bg:"#ffebee", label:"High" },
    medium: { color:"#f9ab00", bg:"#fff3e0", label:"Medium" },
    low:    { color:"#34a853", bg:"#e8f5e9", label:"Low" },
  };

  const tabBtn = (tab) => ({
    padding:"10px 16px", border:"none", cursor:"pointer",
    borderBottom: activeTab === tab ? "3px solid #1a73e8" : "3px solid transparent",
    backgroundColor:"transparent", fontWeight: activeTab === tab ? "600" : "400",
    color: activeTab === tab ? "#1a73e8" : "#666", fontSize:"13px"
  });

  const inp = { width:"100%", padding:"8px", borderRadius:"6px", border:"1px solid #ddd", fontSize:"14px", boxSizing:"border-box", marginBottom:"12px" };
  const modalOverlay = { position:"fixed", top:0, left:0, width:"100%", height:"100%", backgroundColor:"rgba(0,0,0,0.5)", display:"flex", justifyContent:"center", alignItems:"center", zIndex:1000 };

  return (
    <div style={{ backgroundColor:"#f0f2f5", minHeight:"100vh", padding:"24px" }}>

      {/* Header */}
      <div style={{ backgroundColor:"#1a73e8", borderRadius:"12px", padding:"24px", color:"white", marginBottom:"24px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <div>
            <h1 style={{ margin:"0 0 8px" }}>🔔 Notification System</h1>
            <p style={{ margin:0, opacity:0.9 }}>Class alerts, timetable changes & announcements</p>
          </div>
          {unreadCount > 0 && (
            <div style={{ backgroundColor:"#ea4335", borderRadius:"50%", width:"40px", height:"40px", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"16px", fontWeight:"700" }}>
              {unreadCount}
            </div>
          )}
        </div>
      </div>

      {/* Stats */}
      <div style={{ display:"flex", gap:"16px", marginBottom:"24px", flexWrap:"wrap" }}>
        {[
          { label:"Total", value:notifications.length, color:"#1a73e8" },
          { label:"Unread", value:unreadCount, color:"#ea4335" },
          { label:"Schedule", value:notifications.filter((n)=>n.type==="schedule").length, color:"#9c27b0" },
          { label:"Alerts", value:notifications.filter((n)=>n.type==="alert").length, color:"#f9ab00" },
          { label:"Announcements", value:notifications.filter((n)=>n.type==="announcement").length, color:"#34a853" },
        ].map((s) => (
          <div key={s.label} style={{ backgroundColor:s.color, borderRadius:"12px", padding:"16px 20px", color: s.color==="#f9ab00"?"#333":"white", flex:1, minWidth:"100px", textAlign:"center" }}>
            <div style={{ fontSize:"24px", fontWeight:"700" }}>{s.value}</div>
            <div style={{ fontSize:"12px" }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Main Card */}
      <div style={{ backgroundColor:"white", borderRadius:"12px", boxShadow:"0 2px 8px rgba(0,0,0,0.08)", overflow:"hidden" }}>

        {/* Top Bar */}
        <div style={{ padding:"16px 24px", borderBottom:"1px solid #eee", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:"10px" }}>
          <input
            type="text"
            placeholder="🔍 Search notifications..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={{ padding:"8px 12px", borderRadius:"6px", border:"1px solid #ddd", fontSize:"14px", width:"250px" }}
          />
          <div style={{ display:"flex", gap:"8px" }}>
            <button onClick={markAllRead}
              style={{ padding:"8px 16px", backgroundColor:"#e8f0fe", color:"#1a73e8", border:"none", borderRadius:"6px", cursor:"pointer", fontSize:"13px" }}>
              ✅ Mark All Read
            </button>
            <button onClick={() => setShowAddModal(true)}
              style={{ padding:"8px 16px", backgroundColor:"#1a73e8", color:"white", border:"none", borderRadius:"6px", cursor:"pointer", fontSize:"13px" }}>
              + New Notification
            </button>
            <button onClick={clearAll}
              style={{ padding:"8px 16px", backgroundColor:"#ffebee", color:"#c62828", border:"none", borderRadius:"6px", cursor:"pointer", fontSize:"13px" }}>
              🗑️ Clear All
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display:"flex", borderBottom:"1px solid #eee", padding:"0 16px", overflowX:"auto" }}>
          <button style={tabBtn("all")} onClick={() => setActiveTab("all")}>
            🔔 All ({notifications.length})
          </button>
          <button style={tabBtn("schedule")} onClick={() => setActiveTab("schedule")}>
            📅 Schedule ({notifications.filter((n)=>n.type==="schedule").length})
          </button>
          <button style={tabBtn("alert")} onClick={() => setActiveTab("alert")}>
            ⚠️ Alerts ({notifications.filter((n)=>n.type==="alert").length})
          </button>
          <button style={tabBtn("announcement")} onClick={() => setActiveTab("announcement")}>
            📢 Announcements ({notifications.filter((n)=>n.type==="announcement").length})
          </button>
        </div>

        {/* Notifications List */}
        <div style={{ padding:"16px 24px" }}>
          {filteredNotifications.length === 0 ? (
            <div style={{ textAlign:"center", padding:"40px", color:"#666" }}>
              <div style={{ fontSize:"48px", marginBottom:"12px" }}>🔕</div>
              <p>No notifications found!</p>
            </div>
          ) : (
            filteredNotifications.map((n) => {
              const tc = typeConfig[n.type] || typeConfig.announcement;
              const pc = priorityConfig[n.priority] || priorityConfig.medium;
              return (
                <div key={n.id} onClick={() => markRead(n.id)}
                  style={{ display:"flex", gap:"16px", padding:"16px", borderRadius:"10px", marginBottom:"10px", cursor:"pointer", backgroundColor: n.read ? "white" : "#f8f9ff", border: n.read ? "1px solid #f0f0f0" : "1px solid #c5d3f5", transition:"all 0.2s" }}>

                  {/* Icon */}
                  <div style={{ width:"44px", height:"44px", borderRadius:"50%", backgroundColor:tc.bg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"20px", flexShrink:0 }}>
                    {tc.icon}
                  </div>

                  {/* Content */}
                  <div style={{ flex:1 }}>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"start", marginBottom:"4px" }}>
                      <h4 style={{ margin:0, fontSize:"14px", color: n.read ? "#333":"#1a73e8", fontWeight: n.read ? "500":"700" }}>{n.title}</h4>
                      <div style={{ display:"flex", gap:"6px", alignItems:"center", flexShrink:0, marginLeft:"10px" }}>
                        {!n.read && <div style={{ width:"8px", height:"8px", borderRadius:"50%", backgroundColor:"#1a73e8" }} />}
                        <span style={{ fontSize:"11px", padding:"2px 8px", borderRadius:"10px", backgroundColor:pc.bg, color:pc.color }}>{pc.label}</span>
                        <span style={{ fontSize:"11px", padding:"2px 8px", borderRadius:"10px", backgroundColor:tc.bg, color:tc.color }}>{tc.label}</span>
                      </div>
                    </div>
                    <p style={{ margin:"0 0 6px", fontSize:"13px", color:"#555", lineHeight:"1.5" }}>{n.message}</p>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                      <span style={{ fontSize:"12px", color:"#999" }}>🕐 {n.time} • {n.date}</span>
                      <button onClick={(e) => { e.stopPropagation(); deleteNotif(n.id); }}
                        style={{ padding:"3px 10px", backgroundColor:"#ffebee", color:"#c62828", border:"none", borderRadius:"4px", cursor:"pointer", fontSize:"12px" }}>
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Add Notification Modal */}
      {showAddModal && (
        <div style={modalOverlay}>
          <div style={{ backgroundColor:"white", padding:"30px", borderRadius:"12px", width:"440px", maxHeight:"90vh", overflowY:"auto" }}>
            <h3 style={{ marginBottom:"20px" }}>🔔 New Notification</h3>
            <label>Type</label>
            <select style={inp} value={newNotif.type} onChange={(e) => setNewNotif({ ...newNotif, type:e.target.value })}>
              <option value="schedule">📅 Schedule</option>
              <option value="alert">⚠️ Alert</option>
              <option value="announcement">📢 Announcement</option>
            </select>
            <label>Title</label>
            <input style={inp} placeholder="Notification title" value={newNotif.title} onChange={(e) => setNewNotif({ ...newNotif, title:e.target.value })} />
            <label>Message</label>
            <textarea style={{ ...inp, height:"100px", resize:"vertical" }} placeholder="Notification message..." value={newNotif.message} onChange={(e) => setNewNotif({ ...newNotif, message:e.target.value })} />
            <label>Priority</label>
            <select style={inp} value={newNotif.priority} onChange={(e) => setNewNotif({ ...newNotif, priority:e.target.value })}>
              <option value="high">🔴 High</option>
              <option value="medium">🟡 Medium</option>
              <option value="low">🟢 Low</option>
            </select>

            {/* Preview */}
            {newNotif.title && (
              <div style={{ backgroundColor:"#f8f9fa", borderRadius:"8px", padding:"12px", marginBottom:"16px" }}>
                <p style={{ margin:"0 0 4px", fontSize:"12px", color:"#666" }}>Preview:</p>
                <p style={{ margin:"0 0 4px", fontWeight:"600", fontSize:"14px" }}>{typeConfig[newNotif.type]?.icon} {newNotif.title}</p>
                <p style={{ margin:0, fontSize:"13px", color:"#555" }}>{newNotif.message}</p>
              </div>
            )}

            <div style={{ display:"flex", gap:"10px" }}>
              <button onClick={addNotification} style={{ flex:1, padding:"10px", backgroundColor:"#1a73e8", color:"white", border:"none", borderRadius:"6px", cursor:"pointer" }}>Send</button>
              <button onClick={() => setShowAddModal(false)} style={{ flex:1, padding:"10px", backgroundColor:"#999", color:"white", border:"none", borderRadius:"6px", cursor:"pointer" }}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Notifications;