import React from "react";

export const PageName = ({ title, description }) => (
  <div>
    <h2 className="text-2xl font-bold">{title}</h2>
    {description && <p className="mt-1 text-sm opacity-70">{description}</p>}
  </div>
);
