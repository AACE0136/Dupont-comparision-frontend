import React from "react";
import "./Button.css"; // Import the CSS file

export default function CustomButton({
  label,
  onClick,
  variant = "primary",
  disabled = false,
  type = "button",
}) {
  return (
    <button
      className={`custom-button ${variant}`}
      onClick={onClick}
      type={type}
      disabled={disabled}
    >
      {label}
    </button>
  );
}