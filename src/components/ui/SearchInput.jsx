import React from "react";

export const SearchInput = ({ value, onChange, className = "" }) => (
  <label
    className={`input input-bordered flex items-center gap-2h-10 min-w-0 ${className}`}
  >
    <svg
      className="h-[1em] opacity-50 shrink-0"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      <g
        strokeLinejoin="round"
        strokeLinecap="round"
        strokeWidth="2"
        fill="none"
        stroke="currentColor"
      >
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </g>
    </svg>
    <input
      type="search"
      value={value}
      onChange={onChange}
      placeholder="Search"
      className="grow"
    />
  </label>
);
