// Login aur Signup ka reusable controlled password field, show/hide button ke saath.
/*
  PasswordInput.js
  Hinglish: Reusable password input component.
  User eye button se password show/hide kar sakta hai.
*/

// React JSX aur useState local visibility toggle ke liye chahiye.
import React, { useState } from "react";

// Parent label, value, onChange aur placeholder props deta hai; password parent state mein rehta hai.
function PasswordInput({ label, value, onChange, placeholder }) {
  // visible sirf input ka type aur button text badalta hai, password value nahi.
  const [visible, setVisible] = useState(false);

  return (
    <div className="form-group">
      <label>{label}</label>

      <div className="password-wrapper">
        <input
          type={visible ? "text" : "password"}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required
        />

        <button
          type="button"
          className="password-toggle"
          onClick={() => setVisible(!visible)}
        >
          {visible ? "Hide" : "Show"}
        </button>
      </div>
    </div>
  );
}

// Login aur Signup is component ko import karke password fields banate hain.
export default PasswordInput;
