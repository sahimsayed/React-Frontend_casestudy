// Ye User Details page hai.
// User apna name, email aur phone number enter karega.
// Form validation successful hone par details save karke Welcome page open hoga.

// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// function UserDetails() {
//   const navigate = useNavigate();

//   const [form, setForm] = useState({
//     name: "",
//     email: localStorage.getItem("userEmail") || "",
//     phone: "",
//   });

//   const [error, setError] = useState("");

//   const handleChange = (e) => {
//     setForm({
//       ...form,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
//       setError("All fields are required.");
//       return;
//     }

//     if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
//       setError("Enter a valid email address.");
//       return;
//     }

//     if (!/^[0-9]{10}$/.test(form.phone)) {
//       setError("Enter a valid 10 digit phone number.");
//       return;
//     }

//     localStorage.setItem("userDetails", JSON.stringify(form));

//     setError("");
//     navigate("/welcome");
//   };

//   return (
//     <div className="page-container">
//       <div className="form-card">
//         <h1>User Details</h1>
//         <p className="subtitle">Please complete your profile</p>

//         <form onSubmit={handleSubmit}>
//           <label>Full Name</label>
//           <input
//             name="name"
//             type="text"
//             placeholder="Enter your name"
//             value={form.name}
//             onChange={handleChange}
//           />

//           <label>Email Address</label>
//           <input
//             name="email"
//             type="email"
//             value={form.email}
//             onChange={handleChange}
//           />

//           <label>Phone Number</label>
//           <input
//             name="phone"
//             type="tel"
//             placeholder="10 digit mobile number"
//             value={form.phone}
//             onChange={handleChange}
//           />

//           {error && <p className="error">{error}</p>}

//           <button type="submit">Submit Details</button>
//         </form>
//       </div>
//     </div>
//   );
// }

// export default UserDetails;


/*
  UserDetails.js
  Hinglish: Login ke baad user ki additional details collect karta hai.
  Form submit hone par details localStorage mein save hoti hain.
*/

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser } from "../services/auth";
import "../styles/Auth.css";

function UserDetails() {
  const navigate = useNavigate();
  const user = getCurrentUser();

  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: "",
    department: ""
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!/^[0-9]{10}$/.test(form.phone)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    localStorage.setItem(
      "frontend_user_details",
      JSON.stringify(form)
    );

    navigate("/welcome");
  };

  return (
    <div className="auth-page">
      <div className="auth-card details-card">
        <div className="auth-logo">FH</div>

        <h1>User Details</h1>
        <p className="auth-subtitle">
          Please complete your profile information.
        </p>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              readOnly
            />
          </div>

          <div className="form-group">
            <label>Mobile Number</label>
            <input
              name="phone"
              type="tel"
              placeholder="10-digit mobile number"
              value={form.phone}
              onChange={handleChange}
              maxLength={10}
              required
            />
          </div>

          <div className="form-group">
            <label>Department</label>
            <select
              name="department"
              value={form.department}
              onChange={handleChange}
              required
            >
              <option value="">Select Department</option>
              <option value="Engineering">Engineering</option>
              <option value="Human Resources">Human Resources</option>
              <option value="Finance">Finance</option>
              <option value="Marketing">Marketing</option>
              <option value="Operations">Operations</option>
            </select>
          </div>

          <button className="primary-btn full-width" type="submit">
            Save & Continue
          </button>
        </form>
      </div>
    </div>
  );
}

export default UserDetails;
