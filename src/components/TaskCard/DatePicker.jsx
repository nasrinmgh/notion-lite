import { useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import "./DatePicker.css";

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

  const monthName = currentMonth.toLocaleDateString("en-US", {
    month: "long",
  });

  return (
    <div className="date-picker">
      <div className="date-picker__head">
        <button
          type="button"
          onClick={() => changeMonth(-1)}
          className="date-picker__nav"
          aria-label="Previous month"
        >
          <ChevronLeft size={18} />
        </button>

        <span className="date-picker__month">
          {currentMonth.toLocaleDateString("en-US", {
            month: "long",
            year: "numeric",
          })}
        </span>

        <button
          type="button"
          onClick={() => changeMonth(1)}
          className="date-picker__nav"
          aria-label="Next month"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      <div className="date-picker__weekdays" aria-hidden="true">
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>

      <div className="date-picker__grid">
        {days.map((day, index) => {
          if (!day)
            return (
              <span
                key={`empty-${index}`}
                className="date-picker__empty"
                aria-hidden="true"
              />
            );

          const date = formatDate(day);
          const isSelected = date === dueDate;
          const isToday = date === todayString;

          return (
            <button
              key={day}
              type="button"
              onClick={() => setDueDate(date)}
              data-selected={isSelected ? "true" : undefined}
              data-today={isToday ? "true" : undefined}
              aria-pressed={isSelected}
              aria-label={`${monthName} ${day}, ${year}${isToday ? " (today)" : ""}`}
              className="date-cell"
            >
              {day}
            </button>
          );
        })}
      </div>

      {dueDate && (
        <div className="date-picker__foot">
          <button
            type="button"
            onClick={() => setDueDate("")}
            className="date-picker__clear"
          >
            <X size={13} aria-hidden="true" />
            Remove deadline
          </button>
        </div>
      )}
    </div>
  );
};
