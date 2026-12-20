import React from "react";

export const Button = ({ label, type, onClick, className = "", children }) => (
  <button
    type="button"
    onClick={onClick}
    className={`btn btn-${type} h-10 min-h-10 px-5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg border-0 ${className}`}
  >
    {children ?? label}
  </button>
);
