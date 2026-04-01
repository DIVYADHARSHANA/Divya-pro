import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/Login";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import AddSchedule from "./components/AddSchedule";
import ViewSchedule from "./components/ViewSchedule";
import Profile from "./components/Profile";
import Attendance from "./components/Attendance";
import SmartClassroom from "./components/SmartClassroom";
import Notifications from "./components/Notifications";
import Reports from "./components/Reports";
import FileSharing from "./components/FileSharing";
import SmartFeatures from "./components/SmartFeatures";
function PrivateRoute({ children }) {
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  return isLoggedIn ? (
    <>
      <Navbar />
      {children}
    </>
  ) : (
    <Navigate to="/login" />
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<PrivateRoute><Home /></PrivateRoute>} />
        <Route path="/add" element={<PrivateRoute><AddSchedule /></PrivateRoute>} />
        <Route path="/view" element={<PrivateRoute><ViewSchedule /></PrivateRoute>} />
        <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
        <Route path="/attendance" element={<PrivateRoute><Attendance /></PrivateRoute>} />
        <Route path="/smart" element={<PrivateRoute><SmartClassroom /></PrivateRoute>} />
        <Route path="/notifications" element={<PrivateRoute><Notifications /></PrivateRoute>} />
      <Route path="/reports" element={<PrivateRoute><Reports /></PrivateRoute>} />
      <Route path="/files" element={<PrivateRoute><FileSharing /></PrivateRoute>} />
      <Route path="/smartfeatures" element={<PrivateRoute><SmartFeatures /></PrivateRoute>} />
      </Routes>
    </Router>
  );
}

export default App;