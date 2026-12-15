// Protected /thank-you page journey completion dikhata hai aur logout ka option deta hai.
// Neeche commented-out purana example active logout flow nahi hai.
// Ye Thank You page hai.
// Welcome page se Continue button click hone par ye page open hota hai.
// Logout button user ka login session clear karta hai.


/*
 Ye final success page hai.
  User ki journey complete hone par thank you message show karta hai.
*/

// React JSX ke liye, useNavigate redirect ke liye, logoutUser session clear karne ke liye hai.
// Auth.css success card aur button ki styling deta hai.
import React from "react";
import { useNavigate } from "react-router-dom";
import { logoutUser } from "../services/auth";
import "../styles/Auth.css";

// Welcome ka Complete Journey button /thank-you kholta hai; App ProtectedRoute se access check karta hai.
function ThankYou() {
  const navigate = useNavigate();

  // Session hata kar /login par bhejte hain; account aur profile localStorage mein rehte hain.
  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

  return (
    <div className="auth-page">
      <div className="auth-card success-card">
        <div className="success-icon">✓</div>

        <h1>Thank You!</h1>

        <p className="auth-subtitle">
          Your journey has been completed successfully.
        </p>

        <p className="success-description">
          Thank you for exploring our Frontend Development
          Case Study application.
        </p>

        <button
          className="primary-btn full-width"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

// App is default export ko protected /thank-you route par render karta hai.
export default ThankYou;
