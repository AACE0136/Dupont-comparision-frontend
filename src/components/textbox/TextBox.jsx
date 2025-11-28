import React from "react";
import "./TextBox.css";

const TextBox = ({
  label,
  placeholder,
  value,
  onChange,
  type = "text",
  name,
  error,
  isPassword = false
}) => {
  return (
    <div className="textbox-container">
      {label && (
        <label className="textbox-label" htmlFor={name}>
          {label}
        </label>
      )}
      <input
        className={`textbox-input ${error ? "textbox-input-error" : ""}`}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        name={name}
        id={name}
      />
      {error && <p className="textbox-error">{error}</p>}
    </div>
  );
};

export default TextBox;
