/*
  
  Dashboard ka top navigation bar.
  User ka naam aur logout button display karta hai.
*/

import React from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser, logoutUser } from "../services/auth";

function Navbar() {
  const navigate = useNavigate();
  const user = getCurrentUser();

  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

  return (
    <header className="navbar">
      <div className="brand">FrontendHub</div>

      <div className="navbar-user">
        <span>Welcome, {user?.name || "User"}</span>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </header>
  );
}

export default Navbar;
