
// Ye Login page hai.
// User email aur password enter karega.
// Basic validation ke baad demo login successful hoga.

// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// function Login() {
//   const navigate = useNavigate();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");

//   const handleLogin = (e) => {
//     e.preventDefault();

//     if (!email.trim() || !password.trim()) {
//       setError("Please enter email and password.");
//       return;
//     }

//     const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//     if (!emailPattern.test(email)) {
//       setError("Please enter a valid email address.");
//       return;
//     }

//     if (password.length < 6) {
//       setError("Password must contain at least 6 characters.");
//       return;
//     }

//     localStorage.setItem("isLoggedIn", "true");
//     localStorage.setItem("userEmail", email);

//     setError("");
//     navigate("/user-details");
//   };

//   return (
//     <div className="page-container">
//       <div className="form-card">
//         <h1>Welcome Back</h1>
//         <p className="subtitle">Login to continue</p>

//         <form onSubmit={handleLogin}>
//           <label>Email Address</label>
//           <input
//             type="email"
//             placeholder="Enter your email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//           />

//           <label>Password</label>
//           <input
//             type="password"
//             placeholder="Enter your password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//           />

//           {error && <p className="error">{error}</p>}

//           <button type="submit">Login</button>
//         </form>
//       </div>
//     </div>
//   );
// }

// export default Login;

/*
Ye login page hai.
  User email aur password enter karega.
  Credentials correct hone par User Details page open hoga.
*/

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/auth";
import PasswordInput from "../components/PasswordInput";
import "../styles/Auth.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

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

export default Login;
