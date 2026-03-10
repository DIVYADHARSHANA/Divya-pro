import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

import Home from "./pages/Home";
import AddSchedule from "./components/AddSchedule";
import ViewSchedule from "./components/ViewSchedule";
import Navbar from "./components/Navbar";
function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <div className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/add" element={<AddSchedule />} />
            <Route path="/view" element={<ViewSchedule />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;