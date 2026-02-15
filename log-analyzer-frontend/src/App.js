import React from "react";
import "./App.css";
import CreateLog from "./components/CreateLog";
import AverageResponse from "./components/AverageResponse";
import TopSlowest from "./components/TopSlowest";
import ErrorCount from "./components/ErrorCount";

function App() {
  return (
    <div className="container">
      <h1>Log Analyzer Dashboard</h1>

      <div className="card">
        <CreateLog />
      </div>

      <div className="card">
        <AverageResponse />
      </div>

      <div className="card">
        <TopSlowest />
      </div>

      <div className="card">
        <ErrorCount />
      </div>
    </div>
  );
}

export default App;

