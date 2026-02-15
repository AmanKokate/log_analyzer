import React, { useEffect, useState } from "react";
import API from "../api";

function ErrorCount() {
  const [errors, setErrors] = useState([]);

  useEffect(() => {
    fetchErrors();
  }, []);

  const fetchErrors = async () => {
    const response = await API.get("errors-per-service/");
    setErrors(response.data);
  };

  return (
    <div>
      <h2>Error Count Per Service</h2>
      <ul>
        {errors.map((item, index) => (
          <li key={index}>
            {item.service_name} - {item.error_count} errors
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ErrorCount;

