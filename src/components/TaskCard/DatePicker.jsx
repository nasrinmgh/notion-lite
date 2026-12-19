import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export const DatePicker = ({ dueDate, setDueDate }) => {
  const [currentMonth, setCurrentMonth] = useState(() => {
    const date = dueDate ? new Date(`${dueDate}T12:00:00`) : new Date();
    return new Date(date.getFullYear(), date.getMonth(), 1);
  });

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const today = new Date();
  const todayString = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  const formatDate = (day) =>
    `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

  const changeMonth = (amount) => {
    setCurrentMonth(new Date(year, month + amount, 1));
  };

  const days = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <div className="w-full text-slate-200">
      <div className="flex items-center justify-between mb-4">
        <button
          type="button"
          onClick={() => changeMonth(-1)}
          className="btn btn-ghost btn-sm btn-square"
          aria-label="Previous month"
        >
          <ChevronLeft size={18} />
        </button>

        <span className="font-semibold">
          {currentMonth.toLocaleDateString("en-US", {
            month: "long",
            year: "numeric",
          })}
        </span>

        <button
          type="button"
          onClick={() => changeMonth(1)}
          className="btn btn-ghost btn-sm btn-square"
          aria-label="Next month"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-xs text-slate-400 mb-2">
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-0.5 w-full min-w-0">
        {days.map((day, index) => {
          if (!day) return <div key={`empty-${index}`} />;

          const date = formatDate(day);
          const isSelected = date === dueDate;
          const isToday = date === todayString;

          return (
            <button
              key={day}
              type="button"
              onClick={() => setDueDate(date)}
              className={`w-full min-w-0 h-9 rounded-lg text-sm transition
                ${isSelected ? "bg-indigo-600 text-white" : "hover:bg-slate-700"}
                ${isToday && !isSelected ? "border border-indigo-400" : ""}
              `}
            >
              {day}
            </button>
          );
        })}
      </div>

      {dueDate && (
        <button
          type="button"
          onClick={() => setDueDate("")}
          className="text-xs text-red-400 hover:text-red-300 mt-4"
        >
          Remove deadline
        </button>
      )}
    </div>
  );
};
