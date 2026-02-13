import React, { useContext } from "react";
import Sidebar from "./Sidebar";
import { CodeContext } from "./CodeContext";
import "./Dashboard.css";

function Improve() {
  const { code, setCode } = useContext(CodeContext);

  const handleImprove = () => {
    console.log("Running Improver...");
  };

  return (
    <div className="dashboard-container">
      <Sidebar />

      <div className="main-content">
        <h2>Code Improver</h2>

        <textarea
          className="code-editor"
          placeholder="Write your code here..."
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />

        <button className="action-btn" onClick={handleImprove}>
          Run Improver
        </button>

        <div className="output-box">
          <h3>View Improved Code</h3>
        </div>
      </div>
    </div>
  );
}

export default Improve;
