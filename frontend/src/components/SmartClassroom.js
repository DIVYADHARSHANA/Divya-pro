import React, { useState } from "react";

function SmartClassroom() {
  const [activeTab, setActiveTab] = useState("board");
  const [boardContent, setBoardContent] = useState("");
  const [boardColor, setBoardColor] = useState("#ffffff");
  const [boardFontSize, setBoardFontSize] = useState(24);
  const [boardBg, setBoardBg] = useState("#1a1a2e");
  const [drawings, setDrawings] = useState([]);
  const [sharedFiles, setSharedFiles] = useState([
    { id:1, name:"Math_Chapter1.pdf", type:"PDF", size:"2.4 MB", sharedBy:"Kumar", time:"9:00 AM", downloads:5 },
    { id:2, name:"Physics_Lab.pptx", type:"PPT", size:"5.1 MB", sharedBy:"Priya", time:"10:30 AM", downloads:3 },
    { id:3, name:"Chemistry_Notes.docx", type:"DOC", size:"1.2 MB", sharedBy:"Raja", time:"11:00 AM", downloads:8 },
  ]);
  const [recordings, setRecordings] = useState([
    { id:1, title:"Math - Algebra Basics", teacher:"Kumar", subject:"Mathematics", duration:"45:30", date:"2026-03-20", size:"234 MB", status:"Completed" },
    { id:2, title:"Physics - Newton Laws", teacher:"Priya", subject:"Physics", duration:"38:15", date:"2026-03-21", size:"198 MB", status:"Completed" },
    { id:3, title:"Chemistry - Periodic Table", teacher:"Raja", subject:"Chemistry", duration:"52:00", date:"2026-03-22", size:"267 MB", status:"Processing" },
  ]);
  const [devices, setDevices] = useState([
    { id:1, room:"Room 101", light:false, projector:false, ac:false, fan:false, smartboard:false },
    { id:2, room:"Room 102", light:true, projector:true, ac:false, fan:true, smartboard:true },
    { id:3, room:"Room 103", light:false, projector:false, ac:true, fan:false, smartboard:false },
    { id:4, room:"Lab 1", light:true, projector:false, ac:true, fan:true, smartboard:false },
  ]);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [recordingTitle, setRecordingTitle] = useState("");
  const [newFile, setNewFile] = useState({ name:"", type:"PDF", sharedBy:"" });
  const [showAddFile, setShowAddFile] = useState(false);
  const [recordingInterval, setRecordingInterval] = useState(null);
  const [boardTexts, setBoardTexts] = useState([]);
  const [currentText, setCurrentText] = useState("");

  const toggleDevice = (roomId, device) => {
    setDevices(devices.map((d) => d.id === roomId ? { ...d, [device]: !d[device] } : d));
  };

  const toggleAllDevices = (roomId, status) => {
    setDevices(devices.map((d) => d.id === roomId ? { ...d, light:status, projector:status, ac:status, fan:status, smartboard:status } : d));
  };

  const startRecording = () => {
    if (!recordingTitle) { alert("Recording title kudhunga!"); return; }
    setIsRecording(true);
    setRecordingTime(0);
    const interval = setInterval(() => setRecordingTime((t) => t + 1), 1000);
    setRecordingInterval(interval);
  };

  const stopRecording = () => {
    clearInterval(recordingInterval);
    setIsRecording(false);
    const mins = Math.floor(recordingTime / 60);
    const secs = recordingTime % 60;
    setRecordings([...recordings, {
      id: Date.now(), title: recordingTitle, teacher: "Current User",
      subject: "General", duration: `${mins}:${secs.toString().padStart(2,"0")}`,
      date: new Date().toISOString().split("T")[0], size: `${Math.round(recordingTime * 0.5)} MB`, status: "Completed"
    }]);
    setRecordingTitle("");
    setRecordingTime(0);
  };

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2,"0")}:${s.toString().padStart(2,"0")}`;
  };

  const addToBoard = () => {
    if (!currentText) return;
    setBoardTexts([...boardTexts, { text: currentText, color: boardColor, size: boardFontSize }]);
    setCurrentText("");
  };

  const clearBoard = () => setBoardTexts([]);

  const addFile = () => {
    if (!newFile.name) { alert("File name kudhunga!"); return; }
    setSharedFiles([...sharedFiles, { ...newFile, id:Date.now(), time: new Date().toLocaleTimeString(), downloads:0, size:"1 MB" }]);
    setNewFile({ name:"", type:"PDF", sharedBy:"" });
    setShowAddFile(false);
  };

  const deleteRecording = (id) => { if (window.confirm("Delete?")) setRecordings(recordings.filter((r) => r.id !== id)); };
  const deleteFile = (id) => { if (window.confirm("Delete?")) setSharedFiles(sharedFiles.filter((f) => f.id !== id)); };

  const activeDevices = devices.reduce((sum, d) => sum + [d.light, d.projector, d.ac, d.fan, d.smartboard].filter(Boolean).length, 0);

  const tabBtn = (tab) => ({
    padding:"10px 16px", border:"none", cursor:"pointer",
    borderBottom: activeTab === tab ? "3px solid #1a73e8" : "3px solid transparent",
    backgroundColor:"transparent", fontWeight: activeTab === tab ? "600" : "400",
    color: activeTab === tab ? "#1a73e8" : "#666", fontSize:"13px"
  });

  const inp = { width:"100%", padding:"8px", borderRadius:"6px", border:"1px solid #ddd", fontSize:"14px", boxSizing:"border-box", marginBottom:"12px" };
  const modalOverlay = { position:"fixed", top:0, left:0, width:"100%", height:"100%", backgroundColor:"rgba(0,0,0,0.5)", display:"flex", justifyContent:"center", alignItems:"center", zIndex:1000 };

  const deviceIcon = { light:"💡", projector:"📽️", ac:"❄️", fan:"🌀", smartboard:"🖥️" };

  return (
    <div style={{ backgroundColor:"#f0f2f5", minHeight:"100vh", padding:"24px" }}>

      {/* Header */}
      <div style={{ backgroundColor:"#1a73e8", borderRadius:"12px", padding:"24px", color:"white", marginBottom:"24px" }}>
        <h1 style={{ margin:"0 0 8px" }}>🏫 Smart Classroom Features</h1>
        <p style={{ margin:0, opacity:0.9 }}>Control devices, share content & manage lectures</p>
      </div>

      {/* Stats */}
      <div style={{ display:"flex", gap:"16px", marginBottom:"24px", flexWrap:"wrap" }}>
        {[
          { label:"Classrooms", value:devices.length, color:"#1a73e8" },
          { label:"Active Devices", value:activeDevices, color:"#34a853" },
          { label:"Shared Files", value:sharedFiles.length, color:"#f9ab00" },
          { label:"Recordings", value:recordings.length, color:"#9c27b0" },
        ].map((s) => (
          <div key={s.label} style={{ backgroundColor:s.color, borderRadius:"12px", padding:"20px", color:"white", flex:1, minWidth:"120px", textAlign:"center" }}>
            <div style={{ fontSize:"28px", fontWeight:"700", color: s.color==="#f9ab00"?"#333":"white" }}>{s.value}</div>
            <div style={{ fontSize:"12px", color: s.color==="#f9ab00"?"#333":"white" }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ backgroundColor:"white", borderRadius:"12px", boxShadow:"0 2px 8px rgba(0,0,0,0.08)", overflow:"hidden" }}>
        <div style={{ display:"flex", borderBottom:"1px solid #eee", padding:"0 16px", overflowX:"auto" }}>
          <button style={tabBtn("board")} onClick={() => setActiveTab("board")}>🖥️ Smart Board</button>
          <button style={tabBtn("devices")} onClick={() => setActiveTab("devices")}>💡 Device Control</button>
          <button style={tabBtn("content")} onClick={() => setActiveTab("content")}>📁 Content Sharing</button>
          <button style={tabBtn("recording")} onClick={() => setActiveTab("recording")}>🎥 Lecture Recording</button>
        </div>

        <div style={{ padding:"24px" }}>

          {/* Smart Board */}
          {activeTab === "board" && (
            <div>
              <h3 style={{ marginBottom:"16px" }}>🖥️ Smart Board Control</h3>

              {/* Controls */}
              <div style={{ display:"flex", gap:"12px", marginBottom:"16px", flexWrap:"wrap", alignItems:"center" }}>
                <div>
                  <label style={{ fontSize:"12px", color:"#666", display:"block", marginBottom:"4px" }}>Text Color</label>
                  <input type="color" value={boardColor} onChange={(e) => setBoardColor(e.target.value)}
                    style={{ width:"40px", height:"36px", border:"none", borderRadius:"6px", cursor:"pointer" }} />
                </div>
                <div>
                  <label style={{ fontSize:"12px", color:"#666", display:"block", marginBottom:"4px" }}>Font Size</label>
                  <select value={boardFontSize} onChange={(e) => setBoardFontSize(Number(e.target.value))}
                    style={{ padding:"8px", borderRadius:"6px", border:"1px solid #ddd" }}>
                    {[16,20,24,28,32,40,48].map((s) => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ fontSize:"12px", color:"#666", display:"block", marginBottom:"4px" }}>Background</label>
                  <select value={boardBg} onChange={(e) => setBoardBg(e.target.value)}
                    style={{ padding:"8px", borderRadius:"6px", border:"1px solid #ddd" }}>
                    <option value="#1a1a2e">Dark Blue</option>
                    <option value="#000000">Black</option>
                    <option value="#ffffff">White</option>
                    <option value="#1b5e20">Green</option>
                    <option value="#1a237e">Navy</option>
                  </select>
                </div>
                <button onClick={clearBoard}
                  style={{ padding:"8px 16px", backgroundColor:"#ea4335", color:"white", border:"none", borderRadius:"6px", cursor:"pointer", marginTop:"16px" }}>
                  🗑️ Clear Board
                </button>
              </div>

              {/* Board Display */}
              <div style={{ backgroundColor:boardBg, borderRadius:"12px", minHeight:"300px", padding:"24px", marginBottom:"16px", position:"relative", border:"3px solid #333" }}>
                <div style={{ position:"absolute", top:"8px", left:"12px", fontSize:"11px", color:"rgba(255,255,255,0.4)" }}>SMART BOARD</div>
                {boardTexts.length === 0 && (
                  <div style={{ textAlign:"center", color:"rgba(255,255,255,0.3)", marginTop:"80px", fontSize:"16px" }}>
                    Board is empty - Add text below!
                  </div>
                )}
                {boardTexts.map((t, i) => (
                  <div key={i} style={{ color:t.color, fontSize:`${t.size}px`, marginBottom:"8px", lineHeight:"1.4" }}>{t.text}</div>
                ))}
              </div>

              {/* Input */}
              <div style={{ display:"flex", gap:"10px" }}>
                <input
                  style={{ flex:1, padding:"10px", borderRadius:"6px", border:"1px solid #ddd", fontSize:"14px" }}
                  placeholder="Type text to display on board..."
                  value={currentText}
                  onChange={(e) => setCurrentText(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && addToBoard()}
                />
                <button onClick={addToBoard}
                  style={{ padding:"10px 24px", backgroundColor:"#1a73e8", color:"white", border:"none", borderRadius:"6px", cursor:"pointer", fontWeight:"500" }}>
                  Add to Board
                </button>
              </div>

              {/* Quick Actions */}
              <div style={{ display:"flex", gap:"8px", marginTop:"12px", flexWrap:"wrap" }}>
                {["Welcome Students! 👋","Today's Topic:","Important Note: ⚠️","Homework: 📝","Test on Friday! 📅"].map((text) => (
                  <button key={text} onClick={() => { setCurrentText(text); }}
                    style={{ padding:"6px 12px", backgroundColor:"#e8f0fe", color:"#1a73e8", border:"none", borderRadius:"16px", cursor:"pointer", fontSize:"12px" }}>
                    {text}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Device Control */}
          {activeTab === "devices" && (
            <div>
              <h3 style={{ marginBottom:"16px" }}>💡 Classroom Device Control</h3>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(300px, 1fr))", gap:"16px" }}>
                {devices.map((d) => {
                  const activeCount = [d.light, d.projector, d.ac, d.fan, d.smartboard].filter(Boolean).length;
                  return (
                    <div key={d.id} style={{ backgroundColor:"white", borderRadius:"12px", padding:"20px", border:"1px solid #eee", boxShadow:"0 2px 8px rgba(0,0,0,0.06)" }}>
                      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"16px" }}>
                        <h4 style={{ margin:0, color:"#333" }}>🏛️ {d.room}</h4>
                        <span style={{ fontSize:"12px", padding:"3px 10px", borderRadius:"12px", backgroundColor: activeCount > 0 ? "#e8f5e9":"#f5f5f5", color: activeCount > 0 ? "#2e7d32":"#666" }}>
                          {activeCount} active
                        </span>
                      </div>

                      {/* Device Toggles */}
                      {Object.entries(deviceIcon).map(([device, icon]) => (
                        <div key={device} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"8px 0", borderBottom:"1px solid #f5f5f5" }}>
                          <span style={{ fontSize:"14px" }}>{icon} {device.charAt(0).toUpperCase() + device.slice(1)}</span>
                          <div onClick={() => toggleDevice(d.id, device)}
                            style={{ width:"44px", height:"24px", borderRadius:"12px", backgroundColor: d[device] ? "#34a853":"#ddd", cursor:"pointer", position:"relative", transition:"background 0.2s" }}>
                            <div style={{ width:"20px", height:"20px", borderRadius:"50%", backgroundColor:"white", position:"absolute", top:"2px", left: d[device] ? "22px":"2px", transition:"left 0.2s", boxShadow:"0 1px 3px rgba(0,0,0,0.3)" }} />
                          </div>
                        </div>
                      ))}

                      <div style={{ display:"flex", gap:"8px", marginTop:"12px" }}>
                        <button onClick={() => toggleAllDevices(d.id, true)}
                          style={{ flex:1, padding:"8px", backgroundColor:"#34a853", color:"white", border:"none", borderRadius:"6px", cursor:"pointer", fontSize:"12px" }}>
                          All ON
                        </button>
                        <button onClick={() => toggleAllDevices(d.id, false)}
                          style={{ flex:1, padding:"8px", backgroundColor:"#ea4335", color:"white", border:"none", borderRadius:"6px", cursor:"pointer", fontSize:"12px" }}>
                          All OFF
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Content Sharing */}
          {activeTab === "content" && (
            <div>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"16px" }}>
                <h3 style={{ margin:0 }}>📁 Digital Content Sharing</h3>
                <button onClick={() => setShowAddFile(true)}
                  style={{ padding:"8px 20px", backgroundColor:"#1a73e8", color:"white", border:"none", borderRadius:"6px", cursor:"pointer" }}>
                  + Share File
                </button>
              </div>

              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(280px, 1fr))", gap:"16px" }}>
                {sharedFiles.map((f) => {
                  const typeColors = { PDF:"#ea4335", PPT:"#ff9800", DOC:"#1a73e8", VIDEO:"#9c27b0", IMAGE:"#34a853" };
                  const typeEmoji = { PDF:"📄", PPT:"📊", DOC:"📝", VIDEO:"🎥", IMAGE:"🖼️" };
                  return (
                    <div key={f.id} style={{ backgroundColor:"white", borderRadius:"10px", padding:"16px", border:"1px solid #eee", boxShadow:"0 2px 6px rgba(0,0,0,0.05)" }}>
                      <div style={{ display:"flex", alignItems:"start", gap:"12px", marginBottom:"12px" }}>
                        <div style={{ width:"44px", height:"44px", borderRadius:"8px", backgroundColor: typeColors[f.type]||"#666", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"20px", flexShrink:0 }}>
                          {typeEmoji[f.type]||"📁"}
                        </div>
                        <div style={{ flex:1 }}>
                          <h4 style={{ margin:"0 0 4px", fontSize:"14px" }}>{f.name}</h4>
                          <span style={{ fontSize:"12px", backgroundColor: typeColors[f.type]||"#666", color:"white", padding:"2px 8px", borderRadius:"4px" }}>{f.type}</span>
                        </div>
                      </div>
                      <div style={{ fontSize:"13px", color:"#666" }}>
                        <p style={{ margin:"4px 0" }}>👤 Shared by: {f.sharedBy}</p>
                        <p style={{ margin:"4px 0" }}>⏰ {f.time} | 📦 {f.size}</p>
                        <p style={{ margin:"4px 0" }}>⬇️ {f.downloads} downloads</p>
                      </div>
                      <div style={{ display:"flex", gap:"8px", marginTop:"12px" }}>
                        <button style={{ flex:1, padding:"6px", backgroundColor:"#e8f0fe", color:"#1a73e8", border:"none", borderRadius:"6px", cursor:"pointer", fontSize:"12px" }}>
                          ⬇️ Download
                        </button>
                        <button onClick={() => deleteFile(f.id)}
                          style={{ padding:"6px 12px", backgroundColor:"#ffebee", color:"#c62828", border:"none", borderRadius:"6px", cursor:"pointer", fontSize:"12px" }}>
                          🗑️
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Lecture Recording */}
          {activeTab === "recording" && (
            <div>
              <h3 style={{ marginBottom:"16px" }}>🎥 Lecture Recording</h3>

              {/* Recording Control */}
              <div style={{ backgroundColor: isRecording ? "#ffebee":"#f8f9fa", borderRadius:"12px", padding:"24px", marginBottom:"24px", textAlign:"center", border: isRecording ? "2px solid #ea4335":"2px solid #eee" }}>
                <div style={{ fontSize:"48px", marginBottom:"8px" }}>{isRecording ? "🔴":"🎥"}</div>
                {isRecording ? (
                  <>
                    <p style={{ color:"#ea4335", fontWeight:"600", fontSize:"16px", margin:"0 0 8px" }}>● Recording in Progress</p>
                    <p style={{ fontSize:"32px", fontWeight:"700", color:"#ea4335", margin:"0 0 16px", fontFamily:"monospace" }}>{formatTime(recordingTime)}</p>
                    <p style={{ color:"#666", fontSize:"14px", margin:"0 0 16px" }}>{recordingTitle}</p>
                    <button onClick={stopRecording}
                      style={{ padding:"12px 32px", backgroundColor:"#ea4335", color:"white", border:"none", borderRadius:"8px", cursor:"pointer", fontSize:"15px", fontWeight:"500" }}>
                      ⏹️ Stop Recording
                    </button>
                  </>
                ) : (
                  <>
                    <p style={{ color:"#666", margin:"0 0 16px" }}>Start a new lecture recording</p>
                    <input
                      style={{ width:"300px", padding:"10px", borderRadius:"6px", border:"1px solid #ddd", fontSize:"14px", marginBottom:"12px", display:"block", margin:"0 auto 12px" }}
                      placeholder="Enter lecture title..."
                      value={recordingTitle}
                      onChange={(e) => setRecordingTitle(e.target.value)}
                    />
                    <button onClick={startRecording}
                      style={{ padding:"12px 32px", backgroundColor:"#34a853", color:"white", border:"none", borderRadius:"8px", cursor:"pointer", fontSize:"15px", fontWeight:"500", marginTop:"12px" }}>
                      ▶️ Start Recording
                    </button>
                  </>
                )}
              </div>

              {/* Recordings List */}
              <h4 style={{ marginBottom:"12px" }}>📼 Saved Recordings ({recordings.length})</h4>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(280px, 1fr))", gap:"16px" }}>
                {recordings.map((r) => (
                  <div key={r.id} style={{ backgroundColor:"white", borderRadius:"10px", padding:"16px", border:"1px solid #eee" }}>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"start", marginBottom:"10px" }}>
                      <div style={{ fontSize:"32px" }}>🎬</div>
                      <span style={{ fontSize:"12px", padding:"3px 10px", borderRadius:"12px", backgroundColor: r.status==="Completed"?"#e8f5e9":"#fff3e0", color: r.status==="Completed"?"#2e7d32":"#e65100" }}>
                        {r.status}
                      </span>
                    </div>
                    <h4 style={{ margin:"0 0 8px", fontSize:"14px" }}>{r.title}</h4>
                    <div style={{ fontSize:"13px", color:"#666" }}>
                      <p style={{ margin:"3px 0" }}>👤 {r.teacher} | 📚 {r.subject}</p>
                      <p style={{ margin:"3px 0" }}>⏱️ {r.duration} | 📦 {r.size}</p>
                      <p style={{ margin:"3px 0" }}>📅 {r.date}</p>
                    </div>
                    <div style={{ display:"flex", gap:"8px", marginTop:"12px" }}>
                      <button style={{ flex:1, padding:"6px", backgroundColor:"#e8f0fe", color:"#1a73e8", border:"none", borderRadius:"6px", cursor:"pointer", fontSize:"12px" }}>▶️ Play</button>
                      <button style={{ flex:1, padding:"6px", backgroundColor:"#e8f5e9", color:"#2e7d32", border:"none", borderRadius:"6px", cursor:"pointer", fontSize:"12px" }}>⬇️ Download</button>
                      <button onClick={() => deleteRecording(r.id)} style={{ padding:"6px 10px", backgroundColor:"#ffebee", color:"#c62828", border:"none", borderRadius:"6px", cursor:"pointer", fontSize:"12px" }}>🗑️</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Add File Modal */}
      {showAddFile && (
        <div style={modalOverlay}>
          <div style={{ backgroundColor:"white", padding:"30px", borderRadius:"12px", width:"400px" }}>
            <h3 style={{ marginBottom:"20px" }}>📁 Share New File</h3>
            <label>File Name</label>
            <input style={inp} placeholder="e.g. Chapter1.pdf" value={newFile.name} onChange={(e) => setNewFile({ ...newFile, name:e.target.value })} />
            <label>File Type</label>
            <select style={inp} value={newFile.type} onChange={(e) => setNewFile({ ...newFile, type:e.target.value })}>
              <option>PDF</option><option>PPT</option><option>DOC</option><option>VIDEO</option><option>IMAGE</option>
            </select>
            <label>Shared By</label>
            <input style={inp} placeholder="Teacher name" value={newFile.sharedBy} onChange={(e) => setNewFile({ ...newFile, sharedBy:e.target.value })} />
            <div style={{ display:"flex", gap:"10px" }}>
              <button onClick={addFile} style={{ flex:1, padding:"10px", backgroundColor:"#1a73e8", color:"white", border:"none", borderRadius:"6px", cursor:"pointer" }}>Share</button>
              <button onClick={() => setShowAddFile(false)} style={{ flex:1, padding:"10px", backgroundColor:"#999", color:"white", border:"none", borderRadius:"6px", cursor:"pointer" }}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default SmartClassroom;