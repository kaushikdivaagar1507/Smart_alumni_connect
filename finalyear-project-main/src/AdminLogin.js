import React, { useState } from "react";
import "./Login.css"; // same CSS
import { useNavigate } from "react-router-dom";
import axios from "axios";

function AdminLogin() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleAdminLogin = async () => {
    if (!username || !password) {
      alert("Enter admin username and password");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        { username, password }
      );

      alert(res.data.message);

      // Save admin data
      localStorage.setItem("user", JSON.stringify(res.data.user));

      //  Ensure only admin can enter
      if (res.data.user.role === "admin") {
        navigate("/admin/dashboard");
      } else {
        alert("Not authorized as admin");
      }

    } catch (err) {
      if (err.response?.data?.message) {
        alert(err.response.data.message);
      } else {
        alert("Server error");
      }
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">

        {/* Left side */}
        <div className="login-left">
          <h1>ADMIN<br />LOGIN</h1>
        </div>

        {/* Right side */}
        <div className="login-right">

          <label>ADMIN USERNAME</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <label>PASSWORD</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="login-btn" onClick={handleAdminLogin}>
            LOGIN
          </button>

        </div>

      </div>
    </div>
  );
}

export default AdminLogin;
