import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API } from "../api/api";

export default function RegisterBike({ owner }) {
  const [bikeModel, setBikeModel] = useState("");
  const [licenseNo, setLicenseNo] = useState("");
  const [serviceType, setServiceType] = useState("");
  const [issues, setIssues] = useState("");
  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      await API.post("/bikes", {
        owner: { id: owner.id },
        ownerName: owner.username,
        contact: owner.email,
        bikeModel,
        licenseNo,
        serviceType,
        issues,
        status: "Pending"
      });
      alert("Bike registered successfully!");
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      alert("Error registering bike");
    }
  };

  return (
    <div className="container">
      <h2>Register Bike</h2>
      <input placeholder="Bike Model" value={bikeModel} onChange={e=>setBikeModel(e.target.value)} />
      <input placeholder="License Number" value={licenseNo} onChange={e=>setLicenseNo(e.target.value)} />
      <input placeholder="Service Type" value={serviceType} onChange={e=>setServiceType(e.target.value)} />
      <textarea placeholder="Issues" value={issues} onChange={e=>setIssues(e.target.value)} />
      <button onClick={handleRegister}>Register</button>
    </div>
  );
}