import React, { useEffect, useState } from "react";
import API from "../api";

function AverageResponse() {
  const [average, setAverage] = useState(null);

  useEffect(() => {
    fetchAverage();
  }, []);

  const fetchAverage = async () => {
    const response = await API.get("average-response/");
    setAverage(response.data.average_response_time);
  };

  return (
    <div>
      <h2>Average Response Time</h2>
      <p>{average ? `${average.toFixed(2)} ms` : "Loading..."}</p>
    </div>
  );
}

export default AverageResponse;

