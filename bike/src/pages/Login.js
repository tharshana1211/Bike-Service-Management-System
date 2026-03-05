import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API } from "../api/api";
import "../App.css";

export default function Login({ setOwner }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await API.post("/owners/login", { username, password });
      if (res.data) {
        setOwner(res.data);
        navigate("/dashboard");
      } else alert("Invalid credentials");
    } catch (err) {
      console.error(err);
      alert("Error logging in");
    }
  };

  return (
    <div className="container login-container">
      <h2>Welcome to Bike Service Management</h2>
      <p className="login-subtitle">Track your bikes, register services, and view service history all in one place!</p>
      <div className="login-form">
        <input
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
        />
        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        <button onClick={handleLogin}>Login</button>
      </div>
      <p className="login-footer">
        Don't have an account? <span style={{ color: "#ffcc00", cursor: "pointer" }}>Register here</span>
      </p>
    </div>
  );
}