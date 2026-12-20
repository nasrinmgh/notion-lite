import React, { useState } from "react";
import {
  Trash2,
  Pin,
  Calendar,
  Circle,
  Clock,
  CheckCircle2,
} from "lucide-react";

const getTodayDate = () => {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const formatDate = (date) => {
  if (!date) return "";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const statuses = {
  todo: {
    label: "To do",
    icon: Circle,
    className: "text-slate-500 bg-slate-100",
  },
  "in-progress": {
    label: "In progress",
    icon: Clock,
    className: "text-blue-600 bg-blue-50",
  },
  completed: {
    label: "Completed",
    icon: CheckCircle2,
    className: "text-green-600 bg-green-50",
  },
};

export const TaskPreview = ({
  task,
  onDelete,
  setTaskEditor,
  onTogglePin,
  onUpdateStatus,
}) => {
  const [isStatusOpen, setIsStatusOpen] = useState(false);
  const currentStatus = statuses[task.status || "todo"];
  const today = getTodayDate();

  const deadlineStatus =
    task.status === "completed"
      ? null
      : task.dueDate
        ? task.dueDate < today
          ? "overdue"
          : task.dueDate === today
            ? "today"
            : "upcoming"
        : null;

  const StatusIcon = currentStatus.icon;

  return (
    <div
      onClick={() => {
        setIsStatusOpen(false);
        setTaskEditor(task);
      }}
      className="
  group
  w-full
  min-w-0
  bg-base-100
  rounded-xl
  border border-base-300
  p-4 sm:p-5
  shadow-sm
  hover:shadow-md
  transition-all duration-200
"
    >
      <div className="flex items-start justify-between mb-2">
        <h3 className="min-w-0 flex-1 text-lg font-bold text-slate-800 truncate">
          {task.title?.trim() ? task.title : "Untitled"}
        </h3>
        <div className="flex shrink-0 items-center gap-2 opacity-100 group-hover:opacity-100 transition-opacity">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
          >
            <Trash2 size={18} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onTogglePin(task.id);
            }}
            className="flex items-center justify-center p-1.5 rounded-lg transition-colors hover:bg-slate-800"
            title={task.isPinned ? "Unpin task" : "Pin task"}
          >
            <Pin
              size={18}
              fill={task.isPinned ? "currentColor" : "none"}
              className={
                task.isPinned
                  ? "text-indigo-400"
                  : "text-slate-400 hover:text-indigo-300"
              }
            />{" "}
          </button>
        </div>
      </div>
      <p className="text-sm text-slate-600 mb-6 line-clamp-3 leading-relaxed">
        {task.description}
      </p>

      {/* Labels + Status */}
      <div className="flex flex-wrap items-center gap-2 mt-3 mb-3">
        {/* Labels */}
        {task.labels?.length > 0 && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex flex-wrap gap-2"
          >
            {task.labels.map((label) => (
              <span
                key={label}
                className="bg-indigo-500/20 text-indigo-300 px-3 py-1 rounded-full text-xs font-medium"
              >
                {label}
              </span>
            ))}
          </div>
        )}

        {/* Status */}
        <div className="relative">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsStatusOpen((prev) => !prev);
            }}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition ${currentStatus.className}`}
          >
            <StatusIcon size={14} />
            {currentStatus.label}
          </button>

          {isStatusOpen && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="absolute top-full left-0 mt-2 w-36 bg-white border border-slate-200 rounded-xl shadow-lg p-1 z-50"
            >
              {Object.entries(statuses).map(([status, config]) => {
                const Icon = config.icon;

                return (
                  <button
                    key={status}
                    onClick={() => {
                      onUpdateStatus(task.id, status);
                      setIsStatusOpen(false);
                    }}
                    className={`flex items-center gap-2 w-full px-3 py-2 rounded-lg text-sm hover:bg-slate-100 transition ${
                      task.status === status ? "font-semibold" : ""
                    }`}
                  >
                    <Icon
                      size={15}
                      className={config.className.split(" ")[0]}
                    />
                    {config.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {task.checklist?.length > 0 &&
        (() => {
          const total = task.checklist.length;
          const done = task.checklist.filter((i) => i.done).length;
          return (
            <div className="mt-3">
              <div className="mb-1 flex justify-between text-xs text-slate-500">
                <span>Checklist</span>
                <span>
                  {done}/{total}
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-indigo-600 transition-all"
                  style={{ width: `${(done / total) * 100}%` }}
                />
              </div>
            </div>
          );
        })()}

      {/* Due Date */}
      {task.dueDate && task.status !== "completed" && (
        <div
          onClick={(e) => e.stopPropagation()}
          className={`flex items-center gap-1.5 mt-3 text-xs font-medium ${
            deadlineStatus === "overdue"
              ? "text-red-400"
              : deadlineStatus === "today"
                ? "text-orange-400"
                : "text-slate-400"
          }`}
        >
          <Calendar size={14} />

          <span>
            {deadlineStatus === "overdue"
              ? `Overdue · ${formatDate(task.dueDate)}`
              : deadlineStatus === "today"
                ? "Due today"
                : `Due ${formatDate(task.dueDate)}`}
          </span>
        </div>
      )}
    </div>
  );
};
