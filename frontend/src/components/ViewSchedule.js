import React, { useEffect, useState } from "react";
import { scheduleAPI } from "../services/api";

function ViewSchedule() {
  const [schedule, setSchedule] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSchedule = async () => {
      try {
        const data = await scheduleAPI.getAllSchedules();
        setSchedule(data);
        setError("");
      } catch (err) {
        setError("Failed to load schedule. Please ensure the backend server is running.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchSchedule();
  }, []);

  return (
    <div className="table-container">
      <h2>Class Timetable</h2>
      {error && <div className="alert alert-error">{error}</div>}
      {loading ? (
        <p>Loading schedule...</p>
      ) : schedule.length === 0 ? (
        <p>No schedule entries found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Subject</th>
              <th>Teacher</th>
              <th>Room</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            {schedule.map((s, index) => (
              <tr key={index}>
                <td>{s.subject}</td>
                <td>{s.teacher}</td>
                <td>{s.room}</td>
                <td>{s.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ViewSchedule;