import React, { useState } from "react";

function FileSharing() {
  const [activeTab, setActiveTab] = useState("materials");
  const [searchText, setSearchText] = useState("");
  const [filterType, setFilterType] = useState("All");
  const [filterSubject, setFilterSubject] = useState("All");
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showAssignmentModal, setShowAssignmentModal] = useState(false);
  const [uploadType, setUploadType] = useState("material");

  const [materials, setMaterials] = useState([
    { id:1, title:"Mathematics - Algebra Notes", subject:"Mathematics", type:"PDF", size:"2.4 MB", uploadedBy:"Kumar", date:"2026-03-20", downloads:24, description:"Complete algebra chapter notes with examples", category:"Notes" },
    { id:2, title:"Physics - Newton Laws PPT", subject:"Physics", type:"PPT", size:"5.1 MB", uploadedBy:"Priya", date:"2026-03-21", downloads:18, description:"Presentation slides for Newton's laws of motion", category:"PPT" },
    { id:3, title:"Chemistry - Periodic Table", subject:"Chemistry", type:"PDF", size:"1.2 MB", uploadedBy:"Raja", date:"2026-03-22", downloads:31, description:"Complete periodic table reference sheet", category:"Notes" },
    { id:4, title:"CS - Data Structures", subject:"Computer Science", type:"PDF", size:"3.8 MB", uploadedBy:"Kumar", date:"2026-03-23", downloads:42, description:"Data structures and algorithms study material", category:"Textbook" },
    { id:5, title:"Physics Lab Manual", subject:"Physics", type:"DOC", size:"2.1 MB", uploadedBy:"Priya", date:"2026-03-24", downloads:15, description:"Lab manual for physics practical experiments", category:"Lab Manual" },
    { id:6, title:"Math - Integration Tutorial", subject:"Mathematics", type:"VIDEO", size:"245 MB", uploadedBy:"Kumar", date:"2026-03-25", downloads:8, description:"Video tutorial on integration techniques", category:"Video" },
  ]);

  const [assignments, setAssignments] = useState([
    { id:1, title:"Math Assignment 1 - Calculus", subject:"Mathematics", dueDate:"2026-04-05", uploadedBy:"Kumar", date:"2026-03-20", submissions:12, totalStudents:30, description:"Solve integration problems from chapter 3", status:"Active", type:"PDF" },
    { id:2, title:"Physics Lab Report", subject:"Physics", dueDate:"2026-04-03", uploadedBy:"Priya", date:"2026-03-21", submissions:8, totalStudents:30, description:"Submit lab report for pendulum experiment", status:"Active", type:"DOC" },
    { id:3, title:"Chemistry Project", subject:"Chemistry", dueDate:"2026-03-30", uploadedBy:"Raja", date:"2026-03-18", submissions:25, totalStudents:30, description:"Group project on organic chemistry reactions", status:"Urgent", type:"PPT" },
    { id:4, title:"CS Programming Assignment", subject:"Computer Science", dueDate:"2026-04-10", uploadedBy:"Kumar", date:"2026-03-22", submissions:5, totalStudents:30, description:"Implement sorting algorithms in Java", status:"Active", type:"ZIP" },
  ]);

  const [newMaterial, setNewMaterial] = useState({ title:"", subject:"Mathematics", type:"PDF", size:"", uploadedBy:"", description:"", category:"Notes" });
  const [newAssignment, setNewAssignment] = useState({ title:"", subject:"Mathematics", dueDate:"", uploadedBy:"", description:"", totalStudents:30, type:"PDF" });

  const subjects = ["All","Mathematics","Physics","Chemistry","Computer Science","English"];
  const fileTypes = ["All","PDF","PPT","DOC","VIDEO","ZIP","IMAGE"];

  const typeConfig = {
    PDF:   { color:"#ea4335", bg:"#ffebee", icon:"📄" },
    PPT:   { color:"#ff9800", bg:"#fff3e0", icon:"📊" },
    DOC:   { color:"#1a73e8", bg:"#e8f0fe", icon:"📝" },
    VIDEO: { color:"#9c27b0", bg:"#f3e5f5", icon:"🎥" },
    ZIP:   { color:"#607d8b", bg:"#eceff1", icon:"🗜️" },
    IMAGE: { color:"#34a853", bg:"#e8f5e9", icon:"🖼️" },
  };

  const filteredMaterials = materials.filter((m) =>
    (filterType === "All" || m.type === filterType) &&
    (filterSubject === "All" || m.subject === filterSubject) &&
    (m.title.toLowerCase().includes(searchText.toLowerCase()) ||
     m.subject.toLowerCase().includes(searchText.toLowerCase()))
  );

  const filteredAssignments = assignments.filter((a) =>
    (filterSubject === "All" || a.subject === filterSubject) &&
    (a.title.toLowerCase().includes(searchText.toLowerCase()))
  );

  const handleDownload = (id) => {
    setMaterials(materials.map((m) => m.id === id ? { ...m, downloads: m.downloads + 1 } : m));
    alert("Downloading... ⬇️");
  };

  const handleDeleteMaterial = (id) => { if (window.confirm("Delete?")) setMaterials(materials.filter((m) => m.id !== id)); };
  const handleDeleteAssignment = (id) => { if (window.confirm("Delete?")) setAssignments(assignments.filter((a) => a.id !== id)); };

  const handleAddMaterial = () => {
    if (!newMaterial.title || !newMaterial.uploadedBy) { alert("Title and uploader required!"); return; }
    setMaterials([...materials, { ...newMaterial, id:Date.now(), date:new Date().toISOString().split("T")[0], downloads:0, size: newMaterial.size || "1 MB" }]);
    setNewMaterial({ title:"", subject:"Mathematics", type:"PDF", size:"", uploadedBy:"", description:"", category:"Notes" });
    setShowUploadModal(false);
  };

  const handleAddAssignment = () => {
    if (!newAssignment.title || !newAssignment.dueDate) { alert("Title and due date required!"); return; }
    setAssignments([...assignments, { ...newAssignment, id:Date.now(), date:new Date().toISOString().split("T")[0], submissions:0, status:"Active" }]);
    setNewAssignment({ title:"", subject:"Mathematics", dueDate:"", uploadedBy:"", description:"", totalStudents:30, type:"PDF" });
    setShowAssignmentModal(false);
  };

  const tabBtn = (tab) => ({
    padding:"10px 16px", border:"none", cursor:"pointer",
    borderBottom: activeTab === tab ? "3px solid #1a73e8" : "3px solid transparent",
    backgroundColor:"transparent", fontWeight: activeTab === tab ? "600" : "400",
    color: activeTab === tab ? "#1a73e8" : "#666", fontSize:"13px"
  });

  const inp = { width:"100%", padding:"8px", borderRadius:"6px", border:"1px solid #ddd", fontSize:"14px", boxSizing:"border-box", marginBottom:"12px" };
  const modalOverlay = { position:"fixed", top:0, left:0, width:"100%", height:"100%", backgroundColor:"rgba(0,0,0,0.5)", display:"flex", justifyContent:"center", alignItems:"center", zIndex:1000 };

  const totalDownloads = materials.reduce((sum, m) => sum + m.downloads, 0);
  const totalSubmissions = assignments.reduce((sum, a) => sum + a.submissions, 0);

  return (
    <div style={{ backgroundColor:"#f0f2f5", minHeight:"100vh", padding:"24px" }}>

      {/* Header */}
      <div style={{ background:"linear-gradient(135deg, #1a73e8, #34a853)", borderRadius:"12px", padding:"24px", color:"white", marginBottom:"24px" }}>
        <h1 style={{ margin:"0 0 8px" }}>📁 File & Resource Sharing</h1>
        <p style={{ margin:0, opacity:0.9 }}>Upload, Download Study Materials & Assignments</p>
      </div>

      {/* Stats */}
      <div style={{ display:"flex", gap:"16px", marginBottom:"24px", flexWrap:"wrap" }}>
        {[
          { label:"Study Materials", value:materials.length, color:"#1a73e8", icon:"📚" },
          { label:"Assignments", value:assignments.length, color:"#e91e63", icon:"📝" },
          { label:"Total Downloads", value:totalDownloads, color:"#34a853", icon:"⬇️" },
          { label:"Submissions", value:totalSubmissions, color:"#9c27b0", icon:"✅" },
        ].map((s) => (
          <div key={s.label} style={{ backgroundColor:s.color, borderRadius:"12px", padding:"20px", color:"white", flex:1, minWidth:"130px", textAlign:"center" }}>
            <div style={{ fontSize:"24px", marginBottom:"4px" }}>{s.icon}</div>
            <div style={{ fontSize:"26px", fontWeight:"700" }}>{s.value}</div>
            <div style={{ fontSize:"12px", opacity:0.9 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Main Card */}
      <div style={{ backgroundColor:"white", borderRadius:"12px", boxShadow:"0 2px 8px rgba(0,0,0,0.08)", overflow:"hidden" }}>

        {/* Search & Filter Bar */}
        <div style={{ padding:"16px 24px", borderBottom:"1px solid #eee", display:"flex", gap:"10px", flexWrap:"wrap", alignItems:"center" }}>
          <input
            type="text" placeholder="🔍 Search files..."
            value={searchText} onChange={(e) => setSearchText(e.target.value)}
            style={{ padding:"8px 12px", borderRadius:"6px", border:"1px solid #ddd", fontSize:"14px", flex:1, minWidth:"200px" }}
          />
          <select value={filterSubject} onChange={(e) => setFilterSubject(e.target.value)}
            style={{ padding:"8px 12px", borderRadius:"6px", border:"1px solid #ddd", fontSize:"14px" }}>
            {subjects.map((s) => <option key={s}>{s}</option>)}
          </select>
          <select value={filterType} onChange={(e) => setFilterType(e.target.value)}
            style={{ padding:"8px 12px", borderRadius:"6px", border:"1px solid #ddd", fontSize:"14px" }}>
            {fileTypes.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>

        {/* Tabs */}
        <div style={{ display:"flex", borderBottom:"1px solid #eee", padding:"0 16px", justifyContent:"space-between", alignItems:"center" }}>
          <div style={{ display:"flex" }}>
            <button style={tabBtn("materials")} onClick={() => setActiveTab("materials")}>📚 Study Materials ({materials.length})</button>
            <button style={tabBtn("assignments")} onClick={() => setActiveTab("assignments")}>📝 Assignments ({assignments.length})</button>
          </div>
          <div style={{ display:"flex", gap:"8px", padding:"8px 0" }}>
            {activeTab === "materials" ? (
              <button onClick={() => setShowUploadModal(true)}
                style={{ padding:"8px 16px", backgroundColor:"#1a73e8", color:"white", border:"none", borderRadius:"6px", cursor:"pointer", fontSize:"13px" }}>
                ⬆️ Upload Material
              </button>
            ) : (
              <button onClick={() => setShowAssignmentModal(true)}
                style={{ padding:"8px 16px", backgroundColor:"#e91e63", color:"white", border:"none", borderRadius:"6px", cursor:"pointer", fontSize:"13px" }}>
                + Add Assignment
              </button>
            )}
          </div>
        </div>

        <div style={{ padding:"24px" }}>

          {/* Study Materials */}
          {activeTab === "materials" && (
            <div>
              {/* Category Quick Filter */}
              <div style={{ display:"flex", gap:"8px", marginBottom:"20px", flexWrap:"wrap" }}>
                {["All","Notes","PPT","Textbook","Lab Manual","Video"].map((cat) => (
                  <button key={cat} style={{ padding:"6px 14px", borderRadius:"16px", border:"none", cursor:"pointer", fontSize:"12px", backgroundColor:"#e8f0fe", color:"#1a73e8" }}>
                    {cat}
                  </button>
                ))}
              </div>

              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(300px, 1fr))", gap:"16px" }}>
                {filteredMaterials.map((m) => {
                  const tc = typeConfig[m.type] || typeConfig.PDF;
                  return (
                    <div key={m.id} style={{ backgroundColor:"white", borderRadius:"12px", padding:"20px", border:"1px solid #eee", boxShadow:"0 2px 8px rgba(0,0,0,0.05)", transition:"box-shadow 0.2s" }}>
                      <div style={{ display:"flex", gap:"14px", marginBottom:"12px" }}>
                        <div style={{ width:"52px", height:"52px", borderRadius:"10px", backgroundColor:tc.bg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"24px", flexShrink:0 }}>
                          {tc.icon}
                        </div>
                        <div style={{ flex:1 }}>
                          <h4 style={{ margin:"0 0 4px", fontSize:"14px", color:"#333" }}>{m.title}</h4>
                          <div style={{ display:"flex", gap:"6px", flexWrap:"wrap" }}>
                            <span style={{ fontSize:"11px", padding:"2px 8px", borderRadius:"4px", backgroundColor:tc.bg, color:tc.color }}>{m.type}</span>
                            <span style={{ fontSize:"11px", padding:"2px 8px", borderRadius:"4px", backgroundColor:"#e8f0fe", color:"#1a73e8" }}>{m.subject}</span>
                            <span style={{ fontSize:"11px", padding:"2px 8px", borderRadius:"4px", backgroundColor:"#f3e5f5", color:"#9c27b0" }}>{m.category}</span>
                          </div>
                        </div>
                      </div>
                      <p style={{ margin:"0 0 12px", fontSize:"13px", color:"#666", lineHeight:"1.5" }}>{m.description}</p>
                      <div style={{ fontSize:"12px", color:"#999", marginBottom:"12px" }}>
                        <span>👤 {m.uploadedBy}</span>
                        <span style={{ margin:"0 8px" }}>•</span>
                        <span>📅 {m.date}</span>
                        <span style={{ margin:"0 8px" }}>•</span>
                        <span>📦 {m.size}</span>
                        <span style={{ margin:"0 8px" }}>•</span>
                        <span>⬇️ {m.downloads} downloads</span>
                      </div>
                      <div style={{ display:"flex", gap:"8px" }}>
                        <button onClick={() => handleDownload(m.id)}
                          style={{ flex:1, padding:"8px", backgroundColor:"#1a73e8", color:"white", border:"none", borderRadius:"6px", cursor:"pointer", fontSize:"13px", fontWeight:"500" }}>
                          ⬇️ Download
                        </button>
                        <button style={{ padding:"8px 12px", backgroundColor:"#e8f5e9", color:"#2e7d32", border:"none", borderRadius:"6px", cursor:"pointer", fontSize:"13px" }}>
                          👁️ Preview
                        </button>
                        <button onClick={() => handleDeleteMaterial(m.id)}
                          style={{ padding:"8px 12px", backgroundColor:"#ffebee", color:"#c62828", border:"none", borderRadius:"6px", cursor:"pointer", fontSize:"13px" }}>
                          🗑️
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
              {filteredMaterials.length === 0 && (
                <div style={{ textAlign:"center", padding:"40px", color:"#666" }}>
                  <div style={{ fontSize:"48px", marginBottom:"12px" }}>📭</div>
                  <p>No materials found!</p>
                </div>
              )}
            </div>
          )}

          {/* Assignments */}
          {activeTab === "assignments" && (
            <div>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(300px, 1fr))", gap:"16px" }}>
                {filteredAssignments.map((a) => {
                  const tc = typeConfig[a.type] || typeConfig.PDF;
                  const submissionPct = Math.round((a.submissions / a.totalStudents) * 100);
                  const daysLeft = Math.ceil((new Date(a.dueDate) - new Date()) / (1000*60*60*24));
                  const isUrgent = daysLeft <= 3;
                  return (
                    <div key={a.id} style={{ backgroundColor:"white", borderRadius:"12px", padding:"20px", border: isUrgent ? "2px solid #ea4335":"1px solid #eee", boxShadow:"0 2px 8px rgba(0,0,0,0.05)" }}>
                      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"start", marginBottom:"12px" }}>
                        <div style={{ display:"flex", gap:"10px", alignItems:"start" }}>
                          <div style={{ width:"44px", height:"44px", borderRadius:"10px", backgroundColor:tc.bg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"20px", flexShrink:0 }}>
                            {tc.icon}
                          </div>
                          <div>
                            <h4 style={{ margin:"0 0 4px", fontSize:"14px" }}>{a.title}</h4>
                            <span style={{ fontSize:"12px", color:"#1a73e8", backgroundColor:"#e8f0fe", padding:"2px 8px", borderRadius:"4px" }}>{a.subject}</span>
                          </div>
                        </div>
                        <span style={{ fontSize:"12px", padding:"3px 10px", borderRadius:"12px", backgroundColor: a.status==="Urgent"?"#ffebee":"#e8f5e9", color: a.status==="Urgent"?"#c62828":"#2e7d32", whiteSpace:"nowrap" }}>
                          {a.status==="Urgent"?"🔴":"🟢"} {a.status}
                        </span>
                      </div>

                      <p style={{ margin:"0 0 12px", fontSize:"13px", color:"#666" }}>{a.description}</p>

                      <div style={{ backgroundColor:"#f8f9fa", borderRadius:"8px", padding:"10px", marginBottom:"12px" }}>
                        <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"6px" }}>
                          <span style={{ fontSize:"12px", color:"#555" }}>Submissions</span>
                          <span style={{ fontSize:"12px", fontWeight:"600" }}>{a.submissions}/{a.totalStudents}</span>
                        </div>
                        <div style={{ backgroundColor:"#e0e0e0", borderRadius:"4px", height:"8px" }}>
                          <div style={{ width:`${submissionPct}%`, backgroundColor: submissionPct>=80?"#34a853":"#1a73e8", height:"8px", borderRadius:"4px" }} />
                        </div>
                      </div>

                      <div style={{ fontSize:"12px", color:"#666", marginBottom:"12px" }}>
                        <p style={{ margin:"3px 0" }}>📅 Due: <strong style={{ color: isUrgent?"#ea4335":"#333" }}>{a.dueDate}</strong>
                          {daysLeft > 0 ? <span style={{ color: isUrgent?"#ea4335":"#666" }}> ({daysLeft} days left)</span> : <span style={{ color:"#ea4335" }}> (Overdue!)</span>}
                        </p>
                        <p style={{ margin:"3px 0" }}>👤 By: {a.uploadedBy} • 📅 Posted: {a.date}</p>
                      </div>

                      <div style={{ display:"flex", gap:"8px" }}>
                        <button style={{ flex:1, padding:"8px", backgroundColor:"#e91e63", color:"white", border:"none", borderRadius:"6px", cursor:"pointer", fontSize:"13px" }}>
                          ⬆️ Submit
                        </button>
                        <button onClick={() => handleDownload(a.id)}
                          style={{ flex:1, padding:"8px", backgroundColor:"#1a73e8", color:"white", border:"none", borderRadius:"6px", cursor:"pointer", fontSize:"13px" }}>
                          ⬇️ Download
                        </button>
                        <button onClick={() => handleDeleteAssignment(a.id)}
                          style={{ padding:"8px 12px", backgroundColor:"#ffebee", color:"#c62828", border:"none", borderRadius:"6px", cursor:"pointer", fontSize:"13px" }}>
                          🗑️
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
              {filteredAssignments.length === 0 && (
                <div style={{ textAlign:"center", padding:"40px", color:"#666" }}>
                  <div style={{ fontSize:"48px", marginBottom:"12px" }}>📭</div>
                  <p>No assignments found!</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Upload Material Modal */}
      {showUploadModal && (
        <div style={modalOverlay}>
          <div style={{ backgroundColor:"white", padding:"30px", borderRadius:"12px", width:"440px", maxHeight:"90vh", overflowY:"auto" }}>
            <h3 style={{ marginBottom:"20px" }}>⬆️ Upload Study Material</h3>
            <label>Title</label>
            <input style={inp} placeholder="Material title" value={newMaterial.title} onChange={(e) => setNewMaterial({ ...newMaterial, title:e.target.value })} />
            <label>Subject</label>
            <select style={inp} value={newMaterial.subject} onChange={(e) => setNewMaterial({ ...newMaterial, subject:e.target.value })}>
              {subjects.filter((s)=>s!=="All").map((s) => <option key={s}>{s}</option>)}
            </select>
            <label>File Type</label>
            <select style={inp} value={newMaterial.type} onChange={(e) => setNewMaterial({ ...newMaterial, type:e.target.value })}>
              {["PDF","PPT","DOC","VIDEO","ZIP","IMAGE"].map((t) => <option key={t}>{t}</option>)}
            </select>
            <label>Category</label>
            <select style={inp} value={newMaterial.category} onChange={(e) => setNewMaterial({ ...newMaterial, category:e.target.value })}>
              {["Notes","PPT","Textbook","Lab Manual","Video","Assignment"].map((c) => <option key={c}>{c}</option>)}
            </select>
            <label>File Size</label>
            <input style={inp} placeholder="e.g. 2.4 MB" value={newMaterial.size} onChange={(e) => setNewMaterial({ ...newMaterial, size:e.target.value })} />
            <label>Uploaded By</label>
            <input style={inp} placeholder="Teacher name" value={newMaterial.uploadedBy} onChange={(e) => setNewMaterial({ ...newMaterial, uploadedBy:e.target.value })} />
            <label>Description</label>
            <textarea style={{ ...inp, height:"80px", resize:"vertical" }} placeholder="Brief description..." value={newMaterial.description} onChange={(e) => setNewMaterial({ ...newMaterial, description:e.target.value })} />

            {/* Fake Upload Button */}
            <div style={{ border:"2px dashed #1a73e8", borderRadius:"8px", padding:"20px", textAlign:"center", marginBottom:"12px", cursor:"pointer", backgroundColor:"#f8f9ff" }}>
              <div style={{ fontSize:"32px", marginBottom:"8px" }}>📂</div>
              <p style={{ margin:0, color:"#1a73e8", fontSize:"14px" }}>Click to select file or drag & drop</p>
              <p style={{ margin:"4px 0 0", color:"#999", fontSize:"12px" }}>PDF, PPT, DOC, VIDEO supported</p>
            </div>

            <div style={{ display:"flex", gap:"10px" }}>
              <button onClick={handleAddMaterial} style={{ flex:1, padding:"10px", backgroundColor:"#1a73e8", color:"white", border:"none", borderRadius:"6px", cursor:"pointer" }}>Upload</button>
              <button onClick={() => setShowUploadModal(false)} style={{ flex:1, padding:"10px", backgroundColor:"#999", color:"white", border:"none", borderRadius:"6px", cursor:"pointer" }}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Add Assignment Modal */}
      {showAssignmentModal && (
        <div style={modalOverlay}>
          <div style={{ backgroundColor:"white", padding:"30px", borderRadius:"12px", width:"440px", maxHeight:"90vh", overflowY:"auto" }}>
            <h3 style={{ marginBottom:"20px" }}>📝 Add Assignment</h3>
            <label>Assignment Title</label>
            <input style={inp} placeholder="Assignment title" value={newAssignment.title} onChange={(e) => setNewAssignment({ ...newAssignment, title:e.target.value })} />
            <label>Subject</label>
            <select style={inp} value={newAssignment.subject} onChange={(e) => setNewAssignment({ ...newAssignment, subject:e.target.value })}>
              {subjects.filter((s)=>s!=="All").map((s) => <option key={s}>{s}</option>)}
            </select>
            <label>Due Date</label>
            <input type="date" style={inp} value={newAssignment.dueDate} onChange={(e) => setNewAssignment({ ...newAssignment, dueDate:e.target.value })} />
            <label>File Type</label>
            <select style={inp} value={newAssignment.type} onChange={(e) => setNewAssignment({ ...newAssignment, type:e.target.value })}>
              {["PDF","DOC","PPT","ZIP","IMAGE"].map((t) => <option key={t}>{t}</option>)}
            </select>
            <label>Posted By</label>
            <input style={inp} placeholder="Teacher name" value={newAssignment.uploadedBy} onChange={(e) => setNewAssignment({ ...newAssignment, uploadedBy:e.target.value })} />
            <label>Total Students</label>
            <input type="number" style={inp} value={newAssignment.totalStudents} onChange={(e) => setNewAssignment({ ...newAssignment, totalStudents:Number(e.target.value) })} />
            <label>Description</label>
            <textarea style={{ ...inp, height:"80px", resize:"vertical" }} placeholder="Assignment instructions..." value={newAssignment.description} onChange={(e) => setNewAssignment({ ...newAssignment, description:e.target.value })} />
            <div style={{ display:"flex", gap:"10px" }}>
              <button onClick={handleAddAssignment} style={{ flex:1, padding:"10px", backgroundColor:"#e91e63", color:"white", border:"none", borderRadius:"6px", cursor:"pointer" }}>Add Assignment</button>
              <button onClick={() => setShowAssignmentModal(false)} style={{ flex:1, padding:"10px", backgroundColor:"#999", color:"white", border:"none", borderRadius:"6px", cursor:"pointer" }}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default FileSharing;