
// Ye component protected pages ko secure karta hai.
// Agar user login nahi hai toh usko Login page par redirect karta hai.

// import React from "react";
// import { Navigate } from "react-router-dom";

// function ProtectedRoute({ children }) {
//   const isLoggedIn = localStorage.getItem("isLoggedIn");

//   if (isLoggedIn !== "true") {
//     return <Navigate to="/" replace />;
//   }

//   return children;
// }

// export default ProtectedRoute;


/*
 
 Ye component check karta hai ki user logged in hai ya nahi.
  Agar login nahi hai toh user ko Login page par redirect karta hai.
*/

import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { isAuthenticated } from "../services/auth";

function ProtectedRoute() {
  return isAuthenticated() ? (
    <Outlet />
  ) : (
    <Navigate to="/login" replace />
  );
}

export default ProtectedRoute;

