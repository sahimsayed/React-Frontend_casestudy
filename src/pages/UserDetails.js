// Protected /user-details page current account ki profile collect ya update karke dashboard kholta hai.
// Neeche commented-out purana form example active implementation nahi hai.
// Ye User Details page hai.
// User apna name, email aur phone number enter karega.
// Form validation successful hone par details save karke Welcome page open hoga.

/*
  UserDetails.js
 Login ke baad user ki additional details collect karta hai.
  Form submit hone par details localStorage mein save hoti hain.
*/

// React/useState controlled form ke liye aur useNavigate next route ke liye hai.
// auth service profile read/save aur shared department options deti hai; Auth.css form style karta hai.
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { DEPARTMENTS, getCurrentProfile, saveCurrentProfile } from "../services/auth";
import "../styles/Auth.css";

// App ProtectedRoute ke andar render karta hai; Login aur Signup success par yahan bhejte hain.
function UserDetails() {
  const navigate = useNavigate();
  const user = getCurrentProfile();

  // Saved profile se form prefill hota hai; missing values empty rehti hain aur email read-only hai.
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    department: user?.department || ""
  });

  // error save ya validation failure ka message dikhata hai.
  const [error, setError] = useState("");

  // Input/select ka name use karke matching form field update hota hai.
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // Submit par auth helper required fields aur 10-digit mobile validate karke profile save karta hai.
  // Failure form par dikhta hai; successful save ke baad /welcome khulta hai.
  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    try {
      saveCurrentProfile(form);
    } catch (err) {
      setError(err.message || "Unable to save your profile. Please try again.");
      return;
    }

    navigate("/welcome");
  };

  // Saved custom department list mein na ho to bhi option ke roop mein available rehta hai.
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
              {user?.department && !DEPARTMENTS.includes(user.department) && (
                <option value={user.department}>{user.department}</option>
              )}
              {DEPARTMENTS.map((department) => (
                <option key={department} value={department}>{department}</option>
              ))}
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

// App is default export ko protected /user-details route par use karta hai.
export default UserDetails;
