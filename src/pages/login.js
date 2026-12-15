// Public /login page: demo credentials verify karke user ko profile details tak le jata hai.
// Neeche commented-out purana login example active implementation nahi hai.
// Ye Login page hai.
// User email aur password enter karega.
// Basic validation ke baad demo login successful hoga.

/*
Ye login page hai.
  User email aur password enter karega.
  Credentials correct hone par User Details page open hoga.
*/

// React/useState form state, Link aur useNavigate routing, loginUser session verification ke liye hain.
// PasswordInput reusable child field hai aur Auth.css form ka look deta hai.
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/auth";
import PasswordInput from "../components/PasswordInput";
import "../styles/Auth.css";

// App /login par Login render karta hai; PasswordInput ko value aur onChange props milte hain.
function Login() {
  const navigate = useNavigate();

  // useState typed credentials aur login error ko render ke beech sambhalta hai.
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Submit par email trim karke auth service se check karte hain; success par /user-details khulta hai.
  // Failure par service ka message state mein aata hai aur form ke upar dikhta hai.
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    const result = await loginUser(email.trim(), password);

    if (result.success) {
      navigate("/user-details");
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">FH</div>

        <h1>Welcome Back!</h1>
        <p className="auth-subtitle">
          Sign in to continue to your dashboard.
        </p>
        <p className="demo-auth-note">
          Demo authentication only - not for production or sensitive data.
        </p>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <PasswordInput
            label="Password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="primary-btn full-width" type="submit">
            Sign In
          </button>
        </form>

        <p className="auth-footer">
          Don't have an account?{" "}
          <Link to="/signup">Create Account</Link>
        </p>
      </div>
    </div>
  );
}

// App is default export ko public /login route ke liye use karta hai.
export default Login;
