import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { API } from "../api/api";

export default function Dashboard({ owner }) {
  const [bikes, setBikes] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!owner) navigate("/");
    else API.get(`/bikes/owner/${owner.id}`).then(res => setBikes(res.data));
  }, [owner, navigate]);

  return (
    <div>
      <nav>
        <h2>Bike Service System</h2>
        <div>
          <span style={{marginRight:'15px'}}>Hello, {owner?.username}</span>
          <button onClick={() => window.location.href = '/'} style={{background:'red'}}>Logout</button>
        </div>
      </nav>
      <div className="container">
        <button onClick={() => navigate("/register-bike")}>Register New Bike</button>
        <ul>
          {bikes.map(bike => (
            <li key={bike.id}>
              <p><strong>{bike.bikeModel}</strong></p>
              <p>Status: <span style={{color: bike.status === "Completed" ? "#00ff00" : bike.status === "In Progress" ? "#ffcc00" : "#ff4444"}}>{bike.status}</span></p>
              <button onClick={() => navigate(`/service-details/${bike.id}`)}>View Details</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}