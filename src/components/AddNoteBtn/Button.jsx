import "./Button.css";

export const Button = ({ label, type, onClick, className = "", children }) => (
  <button
    type="button"
    onClick={onClick}
    className={`action-btn action-btn--${type || "primary"} ${className}`}
  >
    {children ?? label}
  </button>
);
