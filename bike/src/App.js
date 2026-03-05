import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import RegisterBike from "./pages/RegisterBike";
import ServiceDetails from "./pages/ServiceDetails";
import "./App.css";

function App() {
  const [owner, setOwner] = useState(null);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login setOwner={setOwner} />} />
        <Route path="/dashboard" element={<Dashboard owner={owner} />} />
        <Route path="/register-bike" element={<RegisterBike owner={owner} />} />
        <Route path="/service-details/:bikeId" element={<ServiceDetails owner={owner} />} />
      </Routes>
    </Router>
  );
}

export default App;