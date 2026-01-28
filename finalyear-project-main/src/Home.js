import React from "react";
import "./Home.css";
import { useNavigate } from "react-router-dom";
function Home() {
  const navigate = useNavigate();
  return (
    <div className="home-container">
      {/* Top Navbar */}
      <div className="navbar">
        <div className="logo">CSBS</div>
        <button className="login-btn" onClick={() => navigate("/login")}>LOGIN</button>
      </div>

      {/* Center Right Text */}
      <div className="login-text">
        <span className="hand">☝</span>
        <p>PLEASE<br />LOGIN</p>
      </div>
    </div>
  );
}

export default Home;
