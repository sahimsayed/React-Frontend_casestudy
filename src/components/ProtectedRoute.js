
/*
 
 Ye component check karta hai ki user logged in hai ya nahi.
  Agar login nahi hai toh user ko Login page par redirect karta hai.
*/

// React JSX deta hai; Outlet nested route render aur Navigate redirect karta hai.
// isAuthenticated auth service ke current localStorage session ko check karta hai.
import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { isAuthenticated } from "../services/auth";

// App is component ko /user-details, /welcome aur /thank-you ka parent route banata hai.
function ProtectedRoute() {
  return isAuthenticated() ? (
    <Outlet />
  ) : (
    <Navigate to="/login" replace />
  );
}

// App is default export ko protected route wrapper ki tarah use karta hai.
export default ProtectedRoute;

