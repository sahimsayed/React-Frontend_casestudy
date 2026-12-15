// Welcome dashboard ka child navbar: profile name dikhata hai aur logout karwata hai.
/*
  
  Dashboard ka top navigation bar.
  User ka naam aur logout button display karta hai.
*/

// React JSX ke liye, useNavigate route badalne ke liye aur auth helpers session ke liye hain.
import React from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser, logoutUser } from "../services/auth";

// Welcome userName prop mein updated profile name deta hai; absent ho to session name use hota hai.
function Navbar({ userName }) {
  const navigate = useNavigate();
  const user = getCurrentUser();

  // Sirf session clear hota hai; saved account/profile rehta hai, phir /login khulta hai.
  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

  return (
    <header className="navbar">
      <div className="brand">FrontendHub</div>

      <div className="navbar-user">
        <span>Welcome, {userName || user?.name || "User"}</span>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </header>
  );
}

// Welcome is default export ko dashboard ke top par render karta hai.
export default Navbar;
