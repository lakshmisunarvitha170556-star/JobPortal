import React from "react";
import { useNavigate } from "react-router-dom";
import "./Recuiters.css";

const Recuiters = () => {
  const navigate = useNavigate();

  return (
    <div className="recruiter-container">
      <div className="recruiter-card">

        <h1 className="recruiter-title">Recruiter Dashboard</h1>
        <p className="recruiter-subtitle">Select an option:</p>

        <div className="recruiter-buttons">

          <button
            className="btn-post"
            onClick={() => navigate("/post-job")}
          >
            Post Job
          </button>

          <button
            className="btn-applicants"
            oonClick={() => navigate(`/view-applicants/${job.id}`)}
          >
            View Applicants
          </button>

        </div>

        <button
          className="back-btn"
          onClick={() => navigate("/")}
        >
          ← Back to Home
        </button>

      </div>
    </div>
  );
};

export default Recuiters;