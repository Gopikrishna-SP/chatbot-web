import React, { useState, useEffect } from "react";
import "../styles/signin.css";
import { login } from "../api/auth";

const EmployeeLogin = () => {
  const [employeeId, setEmployeeId] = useState("");
  const [password, setPassword] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) window.location.href = "/dashboard";
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      await login(employeeId, password);
      window.location.href = "/dashboard";
    } catch (err) {
      alert("Login failed: " + err.message);
    }
  };

  return (
    <div className="container">
      <div className="illustration" style={{ background: "linear-gradient(90deg, #4a90e2, #50e3c2)" }}></div>
      <div className="login-form">
        <div className="form-header">
          <h1>Welcome Back!</h1>
          <p>Log in to access your workspace.</p>
        </div>
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Work Email</label>
            <input type="text" placeholder="Enter your email" value={employeeId} onChange={(e) => setEmployeeId(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>

          <div className="forgot-password"><a href="#">Reset Password</a></div>
          <button type="submit" className="login-btn">Sign In</button>
        </form>
        <div className="divider">OR</div>

        <button class="google-btn">
          <svg class="google-icon" height={'16px'}  width={'16px'} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 533.5 544.3">
            <path fill="#4285F4" d="M533.5 278.4c0-17.5-1.5-34.3-4.3-50.7H272v95.9h146.9c-6.4 34.7-25.5 64.1-54.5 83.8v69.7h88.1c51.5-47.5 81.0-117.5 81.0-198.7z"/>
            <path fill="#34A853" d="M272 544.3c73.3 0 134.8-24.4 179.7-66.2l-88.1-69.7c-24.5 16.5-55.7 26.1-91.6 26.1-70.5 0-130.2-47.5-151.6-111.3H31.7v69.9C76.7 479.2 167.5 544.3 272 544.3z"/>
            <path fill="#FBBC05" d="M120.4 329.2c-5.4-16-8.5-33.1-8.5-50.5s3.1-34.5 8.5-50.5V158.3H31.7C11.3 196.2 0 239.3 0 278.7s11.3 82.5 31.7 120.4l88.7-69.9z"/>
            <path fill="#EA4335" d="M272 109.7c37.9-.6 71.2 13.0 97.8 38.5l73.3-73.3C406.9 28.1 344.5-0.3 272 0 167.5 0 76.7 65.1 31.7 158.3l88.7 69.9c21.5-63.8 81.1-111.3 151.6-118.5z"/>
          </svg>
          <span>Sign in with Google</span>
        </button>

      </div>
    </div>
  );
};

export default EmployeeLogin;
