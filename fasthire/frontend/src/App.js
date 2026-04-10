import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import RecruiterDashboard from "./components/Recuiters";
import "./App.css";

/* ================= MAIN PAGE ================= */
function MainApp() {
  const [role, setRole] = useState(null);
  const [page, setPage] = useState("home");
  const [isLogin, setIsLogin] = useState(true);

  const navigate = useNavigate();

  const handleRoleSelect = (selectedRole) => {
    setRole(selectedRole);
    setPage("auth");
  };

  const handleAuthSubmit = (e) => {
    e.preventDefault();

    if (role === "recruiter") {
      navigate("/recruiter");
    } else {
      alert("Seeker page not created yet");
    }
  };

  return (
    <div className="container">

      {/* HOME */}
      {page === "home" && (
        <div className="card">
          <h1 className="title">Select Your Role</h1>

          <div className="button-group">
            <button
              onClick={() => handleRoleSelect("recruiter")}
              className="btn recruiter"
            >
              Recruiter
            </button>

            <button
              onClick={() => handleRoleSelect("seeker")}
              className="btn seeker"
            >
              Job Seeker
            </button>
          </div>
        </div>
      )}

      {/* AUTH */}
      {page === "auth" && (
        <div className="card">
          <h2 className="title">
            {isLogin ? "Login" : "Register"} as {role}
          </h2>

          <form onSubmit={handleAuthSubmit} className="form">
            {!isLogin && (
              <input
                type="text"
                placeholder="Full Name"
                className="input"
                required
              />
            )}

            <input type="email" placeholder="Email" className="input" required />
            <input type="password" placeholder="Password" className="input" required />

            <button type="submit" className="submit-btn">
              {isLogin ? "Login" : "Register"}
            </button>
          </form>

          <p className="switch-text">
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="link-btn"
            >
              {isLogin ? " Register" : " Login"}
            </button>
          </p>
        </div>
      )}
    </div>
  );
}

/* ================= ROUTER ================= */
export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainApp />} />
        <Route path="/recruiter" element={<RecruiterDashboard />} />
      </Routes>
    </Router>
  );
}