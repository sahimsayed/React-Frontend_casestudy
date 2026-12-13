
// Ye Thank You page hai.
// Welcome page se Continue button click hone par ye page open hota hai.
// Logout button user ka login session clear karta hai.

// import React from "react";
// import { useNavigate } from "react-router-dom";

// function ThankYou() {
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     localStorage.removeItem("isLoggedIn");
//     localStorage.removeItem("userEmail");
//     localStorage.removeItem("userDetails");

//     navigate("/");
//   };

//   return (
//     <div className="page-container">
//       <div className="form-card success-card">
//         <div className="success-icon">✓</div>
//         <h1>Thank You!</h1>
//         <p className="subtitle">
//           Your process has been completed successfully.
//         </p>

//         <button onClick={handleLogout}>Logout</button>
//       </div>
//     </div>
//   );
// }

// export default ThankYou;

/*
 Ye final success page hai.
  User ki journey complete hone par thank you message show karta hai.
*/

import React from "react";
import { useNavigate } from "react-router-dom";
import { logoutUser } from "../services/auth";
import "../styles/Auth.css";

function ThankYou() {
  const navigate = useNavigate();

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

export default ThankYou;
