import React, { useState } from "react";
import API from "../api";

function CreateLog() {
  const [formData, setFormData] = useState({
    service_name: "",
    log_level: "INFO",
    response_time: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("create/", formData);
      alert("Log Created Successfully!");
    } catch (error) {
      alert("Error creating log");
    }
  };

  return (
    <div>
      <h2>Create Log</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="service_name"
          placeholder="Service Name"
          onChange={handleChange}
          required
        />
        <select name="log_level" onChange={handleChange}>
          <option value="INFO">INFO</option>
          <option value="ERROR">ERROR</option>
          <option value="WARNING">WARNING</option>
        </select>
        <input
          type="number"
          name="response_time"
          placeholder="Response Time (ms)"
          onChange={handleChange}
          required
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default CreateLog;

