  import React, { useState } from "react";
  import "./Login.css";
  import { useNavigate } from "react-router-dom";
  import axios from "axios";

  function Login() {
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

   const handleLogin = async () => {
  try {
    const res = await axios.post(
      "http://localhost:5000/api/auth/login",
      {
        username,
        password
      }
    );

    alert(res.data.message);

    const user = res.data.user;

    // store user
    localStorage.setItem("user", JSON.stringify(user));

    // ✅ ROLE-BASED REDIRECT
    if (user.role === "student") {
      navigate("/student/home");
    } else if (user.role === "alumni") {
      navigate("/alumni/home");
    
    } else {
      alert("Invalid role");
    }

  } catch (err) {
    if (err.response && err.response.data.message) {
      alert(err.response.data.message);
    } else {
      alert("Server error");
    }
  }
};


    return (
      <div className="login-page">
        <div className="login-card">

          {/* Left */}
          <div className="login-left">
            <h1>LOGIN</h1>
          </div>

          {/* Right */}
          <div className="login-right">
            <label>USERNAME</label>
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

            <span className="forgot">forget password</span>

            <button className="login-btn" onClick={handleLogin}>
              LOGIN
            </button>

            <div className="or">OR</div>

            <button
              className="signup-btn"
              onClick={() => navigate("/signup")}
            >
              Sign up for an account
            </button>
          </div>

        </div>

        <button
          className="admin-btn"
          onClick={() => navigate("/admin")}
        >
          ADMIN
        </button>
      </div>
    );
  }

  export default Login;
