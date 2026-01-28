import React, { useState } from "react";
import axios from "axios";
import "./SignupForm.css";

function StudentSignup() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    batch:"",
    phone: "",
    skills: "",
    areaOfInterest: "",
    password: "",
    confirmPassword: ""
  });

  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [emailVerified, setEmailVerified] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  /* ================= SEND OTP ================= */
  const sendOtp = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/send-otp",
        { email: formData.email }
      );

      alert(res.data.message);
      setOtpSent(true);

    } catch (err) {
      alert(err.response?.data?.message || "Failed to send OTP");
    }
  };

  /* ================= VERIFY OTP ================= */
  const verifyOtp = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/verify-otp",
        { email: formData.email, otp }
      );

      alert(res.data.message);
      setEmailVerified(true);

    } catch (err) {
      alert(err.response?.data?.message || "Invalid OTP");
    }
  };

  /* ================= REGISTER ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!emailVerified) {
      alert("Please verify your email first");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/register",
        {
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          batch:formData.batch,
          phone: formData.phone,
          skills: formData.skills,
          areaOfInterest: formData.areaOfInterest,
          password: formData.password,
          role: "student"
        }
      );

      alert(res.data.message);

    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="signup-page">
      <div className="signup-card">
        <h1>Student Sign Up</h1>

        <form onSubmit={handleSubmit}>
          <input name="firstName" placeholder="First Name" onChange={handleChange} required />
          <input name="lastName" placeholder="Last Name" onChange={handleChange} required />

          <input name="email" placeholder="Email" onChange={handleChange} required />

          {!emailVerified && (
            <>
              <button type="button" onClick={sendOtp}>
                Validate Email
              </button>

              {otpSent && (
                <>
                  <input
                    placeholder="Enter OTP"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                  />
                  <button type="button" onClick={verifyOtp}>
                    Verify OTP
                  </button>
                </>
              )}
            </>
          )}
          <input name="batch" placeholder="batch(25-26)" onChange={handleChange} required/>
          <input name="phone" placeholder="Phone" onChange={handleChange} required />
          <input name="skills" placeholder="Skills (comma separated)" onChange={handleChange} />
          <input name="areaOfInterest" placeholder="Area of Interest" onChange={handleChange} />

          <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
          <input type="password" name="confirmPassword" placeholder="Confirm Password" onChange={handleChange} required />

          <button type="submit">Sign Up</button>
        </form>
      </div>
    </div>
  );
}

export default StudentSignup;
