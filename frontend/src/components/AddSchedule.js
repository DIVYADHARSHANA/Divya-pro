import React, { useState } from "react";
import { scheduleAPI } from "../services/api";

function AddSchedule() {
  const [data, setData] = useState({
    subject: "",
    teacher: "",
    room: "",
    time: ""
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const submitData = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      await scheduleAPI.addSchedule(data);
      setMessage("Schedule added successfully!");
      setData({ subject: "", teacher: "", room: "", time: "" });
      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      setError("Failed to add schedule. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <h2>Add Timetable Entry</h2>
      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-error">{error}</div>}
      <form onSubmit={submitData}>
        <div className="form-group">
          <label>Subject</label>
          <input 
            type="text"
            name="subject" 
            placeholder="Enter subject name" 
            onChange={handleChange}
            value={data.subject}
            required
          />
        </div>

        <div className="form-group">
          <label>Teacher</label>
          <input 
            type="text"
            name="teacher" 
            placeholder="Enter teacher name" 
            onChange={handleChange}
            value={data.teacher}
            required
          />
        </div>

        <div className="form-group">
          <label>Room Number</label>
          <input 
            type="text"
            name="room" 
            placeholder="Enter room number" 
            onChange={handleChange}
            value={data.room}
            required
          />
        </div>

        <div className="form-group">
          <label>Time</label>
          <input 
            type="text"
            name="time" 
            placeholder="Enter time (e.g., 9:00 AM - 10:00 AM)" 
            onChange={handleChange}
            value={data.time}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? "Adding..." : "Add Schedule"}
        </button>
      </form>
    </div>
  );
}

export default AddSchedule;