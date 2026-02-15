import React, { useEffect, useState } from "react";
import API from "../api";

function TopSlowest() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    fetchSlowLogs();
  }, []);

  const fetchSlowLogs = async () => {
    const response = await API.get("top-slowest/");
    setLogs(response.data);
  };

  return (
    <div>
      <h2>Top 5 Slowest Requests</h2>
      <ul>
        {logs.map((log) => (
          <li key={log.id}>
            {log.service_name} - {log.response_time} ms
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TopSlowest;
