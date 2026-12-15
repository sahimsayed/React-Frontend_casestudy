// Public /signup page naya demo account banata hai aur successful signup ke baad login karta hai.
/*
 Naye users ke registration ka page.
  Name, email, password aur confirm password validate honge.
  Password mein uppercase, lowercase, digit aur special character
  hona compulsory hai.
*/

// React/useState form sambhalte hain; Link/useNavigate routes handle karte hain.
// auth helpers account aur session banate hain; PasswordInput child aur Auth.css styling dete hain.
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  registerUser,
  loginUser
} from "../services/auth";
import PasswordInput from "../components/PasswordInput";
import "../styles/Auth.css";

// App /signup par ye component dikhata hai; dono PasswordInput fields parent ki form state use karte hain.
function Signup() {
  const navigate = useNavigate();

  // form input values aur error validation feedback ko useState mein rakhta hai.
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [error, setError] = useState("");

  // Input ke name se sirf us field ki value update hoti hai; baaki form values rehti hain.
  const updateField = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // Password ke saare required rules check karna
  const validatePassword = (password) => {
    return (
      password.length >= 8 &&
      /[A-Z]/.test(password) &&
      /[a-z]/.test(password) &&
      /[0-9]/.test(password) &&
      /[^A-Za-z0-9]/.test(password)
    );
  };

  // Submit par password rules aur confirmation check hote hain, phir account register hota hai.
  // Registration ke baad demo login successful ho to /user-details par navigate hota hai.
  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    if (!validatePassword(form.password)) {
      setError(
        "Password must have 8 characters, uppercase, lowercase, number and special character."
      );
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const result = await registerUser({
      name: form.name.trim(),
      email: form.email.trim(),
      password: form.password
    });

    if (!result.success) {
      setError(result.message);
      return;
    }

    // Registration ke baad automatically demo login karna
    const loginResult = await loginUser(
      form.email.trim(),
      form.password
    );

    if (!loginResult.success) {
      setError(loginResult.message);
      return;
    }

    navigate("/user-details");
  };

  // Ye live rule list form ke neeche valid/invalid status dikhane ke kaam aati hai.
  const passwordRules = [
    ["8 characters minimum", form.password.length >= 8],
    ["One uppercase letter (A-Z)", /[A-Z]/.test(form.password)],
    ["One lowercase letter (a-z)", /[a-z]/.test(form.password)],
    ["One number (0-9)", /[0-9]/.test(form.password)],
    ["One special character (@, #, !)", /[^A-Za-z0-9]/.test(form.password)]
  ];

  return (
    <div className="auth-page">
      <div className="auth-card signup-card">
        <div className="auth-logo">FH</div>

        <h1>Create Account</h1>
        <p className="auth-subtitle">
          Join us and get started today.
        </p>
        <p className="demo-auth-note">
          Demo authentication only - not for production or sensitive data.
        </p>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSignup}>
          <div className="form-group">
            <label>Full Name</label>
            <input
              name="name"
              type="text"
              placeholder="Enter your full name"
              value={form.name}
              onChange={updateField}
              required
              minLength={2}
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              name="email"
              type="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={updateField}
              required
            />
          </div>

          <PasswordInput
            label="Password"
            placeholder="Create a strong password"
            value={form.password}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />

          <div className="password-rules">
            {passwordRules.map(([rule, valid]) => (
              <div
                key={rule}
                className={valid ? "rule-valid" : "rule-invalid"}
              >
                {valid ? "✓" : "○"} {rule}
              </div>
            ))}
          </div>

          <PasswordInput
            label="Confirm Password"
            placeholder="Re-enter your password"
            value={form.confirmPassword}
            onChange={(e) =>
              setForm({
                ...form,
                confirmPassword: e.target.value
              })
            }
          />

          <button className="primary-btn full-width" type="submit">
            Create Account
          </button>
        </form>

        <p className="auth-footer">
          Already have an account?{" "}
          <Link to="/login">Sign In</Link>
        </p>
      </div>
    </div>
  );
}

// App is default export ko public /signup route par render karta hai.
export default Signup;
