import React from "react";
import { useNavigate } from "react-router-dom";
import "./SignupChoice.css";

function SignupChoice() {
  const navigate = useNavigate();

  return (
    <div className="signup-page">
      <div className="signup-card">
        <h1>Sign up</h1>

        <div className="choice-box">
          <button
            className="choice-btn"
            onClick={() => navigate("/signup/student")}
          >
            Are you Student?
          </button>

          <div className="or-line">
            <span></span>
            <p>or</p>
            <span></span>
          </div>

          <button
            className="choice-btn"
            onClick={() => navigate("/signup/alumni")}
          >
            Are you Alumni?
          </button>
        </div>
      </div>
    </div>
  );
}

export default SignupChoice;
