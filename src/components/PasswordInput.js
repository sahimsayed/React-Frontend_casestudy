/*
  PasswordInput.js
  Hinglish: Reusable password input component.
  User eye button se password show/hide kar sakta hai.
*/

import React, { useState } from "react";

function PasswordInput({ label, value, onChange, placeholder }) {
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

export default PasswordInput;
