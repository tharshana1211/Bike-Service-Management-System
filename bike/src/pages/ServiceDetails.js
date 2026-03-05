import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { API } from "../api/api";

export default function ServiceDetails() {
  const { bikeId } = useParams();
  const [bike, setBike] = useState(null);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    API.get(`/bikes/owner/${bikeId}`).then(res => setBike(res.data[0])); 
    API.get(`/service-history/${bikeId}`).then(res => setHistory(res.data));
  }, [bikeId]);

  return (
    <div className="container">
      <h2>Service Details</h2>
      {bike && (
        <div>
          <p><strong>Model:</strong> {bike.bikeModel}</p>
          <p><strong>Status:</strong> <span style={{color: bike.status === "Completed" ? "#00ff00" : "#ffcc00"}}>{bike.status}</span></p>
          <p><strong>Issues:</strong> {bike.issues}</p>
          <p><strong>Service Notes:</strong> {bike.serviceNotes || "Not available yet"}</p>
        </div>
      )}
      <h3>Service History</h3>
      <ul>
        {history.map(h => (
          <li key={h.id}>
            <p><strong>Date:</strong> {new Date(h.completedOn).toLocaleString()}</p>
            <p><strong>Parts Changed:</strong> {h.partsChanged}</p>
            <p><strong>Work Done:</strong> {h.workDone}</p>
            <p><strong>Recommendations:</strong> {h.recommendations}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}