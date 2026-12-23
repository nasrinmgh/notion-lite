import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  Circle,
  Clock,
  ListChecks,
  Pin,
  Trash2,
} from "lucide-react";
import "./TaskPreview.css";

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
    tone: "todo",
  },
  "in-progress": {
    label: "In progress",
    icon: Clock,
    tone: "progress",
  },
  completed: {
    label: "Completed",
    icon: CheckCircle2,
    tone: "done",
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
  const statusMenuRef = useRef(null);
  const statusButtonRef = useRef(null);
  const currentStatus = statuses[task.status || "todo"] || statuses.todo;
  const today = getTodayDate();

  useEffect(() => {
    if (!isStatusOpen) return undefined;

    const handlePointerDown = (event) => {
      if (!statusMenuRef.current?.contains(event.target)) {
        setIsStatusOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsStatusOpen(false);
        statusButtonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isStatusOpen]);

  const openEditor = () => {
    setIsStatusOpen(false);
    setTaskEditor(task);
  };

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
  const hasTitle = Boolean(task.title?.trim());
  const displayTitle = hasTitle ? task.title : "Untitled";

  return (
    <article
      onClick={openEditor}
      className={`note-card ${task.isPinned ? "is-pinned" : ""} ${isStatusOpen ? "has-open-menu" : ""}`}
      data-status={task.status || "todo"}
    >
      <span className="note-card__tape" aria-hidden="true" />

      <header className="note-card__head">
        <span className="note-card__kind">
          {task.isPinned && (
            <Pin size={11} fill="currentColor" aria-hidden="true" />
          )}
          {task.isPinned ? "Pinned leaf" : "Loose leaf"}
        </span>

        <div className="note-card__actions">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            className="icon-button icon-button--danger note-card__delete"
            aria-label={`Delete ${displayTitle}`}
            title="Delete note"
          >
            <Trash2 size={17} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onTogglePin(task.id);
            }}
            className={`icon-button note-card__pin ${task.isPinned ? "is-active" : ""}`}
            title={task.isPinned ? "Unpin task" : "Pin task"}
            aria-label={task.isPinned ? "Unpin note" : "Pin note"}
            aria-pressed={task.isPinned}
          >
            <Pin
              size={17}
              fill={task.isPinned ? "currentColor" : "none"}
            />
          </button>
        </div>
      </header>

      <h3
        className={`note-card__title ${hasTitle ? "" : "is-untitled"}`}
        title={displayTitle}
      >
        {displayTitle}
      </h3>

      {task.description ? (
        <p className="note-card__desc">{task.description}</p>
      ) : (
        <p className="note-card__desc note-card__desc--empty">
          No lines written here yet.
        </p>
      )}

      {/* Labels + Status */}
      <div className="note-card__meta">
        {task.labels?.length > 0 && (
          <div
            className="note-card__labels"
            onClick={(e) => e.stopPropagation()}
          >
            {task.labels.map((label) => (
              <span key={label} className="note-tag">
                {label}
              </span>
            ))}
          </div>
        )}

        <div className="status-menu" ref={statusMenuRef}>
          <button
            ref={statusButtonRef}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsStatusOpen((prev) => !prev);
            }}
            className="status-pill"
            data-tone={currentStatus.tone}
            aria-haspopup="menu"
            aria-expanded={isStatusOpen}
            aria-label={`Status: ${currentStatus.label}. Change status`}
          >
            <StatusIcon size={13} aria-hidden="true" />
            <span>{currentStatus.label}</span>
            <ChevronDown
              className="status-pill__chevron"
              size={12}
              aria-hidden="true"
            />
          </button>

          {isStatusOpen && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="status-pop"
              role="menu"
              aria-label="Change note status"
            >
              {Object.entries(statuses).map(([status, config]) => {
                const Icon = config.icon;
                const isCurrent = (task.status || "todo") === status;

                return (
                  <button
                    key={status}
                    type="button"
                    role="menuitemradio"
                    aria-checked={isCurrent}
                    data-tone={config.tone}
                    onClick={() => {
                      onUpdateStatus(task.id, status);
                      setIsStatusOpen(false);
                    }}
                    className={`status-pop__item ${isCurrent ? "is-current" : ""}`}
                  >
                    <Icon size={15} aria-hidden="true" />
                    <span>{config.label}</span>
                    {isCurrent && (
                      <Check
                        className="status-pop__check"
                        size={13}
                        aria-hidden="true"
                      />
                    )}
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
            <div className="note-card__checklist">
              <div className="note-card__checklist-head">
                <span>
                  <ListChecks size={13} aria-hidden="true" />
                  Checklist
                </span>
                <span>
                  {done}/{total}
                </span>
              </div>
              <div
                className="note-card__progress"
                role="progressbar"
                aria-label="Checklist progress"
                aria-valuemin={0}
                aria-valuemax={total}
                aria-valuenow={done}
              >
                <span style={{ width: `${(done / total) * 100}%` }} />
              </div>
            </div>
          );
        })()}

      {/* Due Date + opening hint */}
      <footer className="note-card__foot">
        {task.dueDate && task.status !== "completed" ? (
          <div
            onClick={(e) => e.stopPropagation()}
            className={`note-due note-due--${deadlineStatus}`}
          >
            <CalendarDays size={13} aria-hidden="true" />
            <span>
              {deadlineStatus === "overdue"
                ? `Overdue · ${formatDate(task.dueDate)}`
                : deadlineStatus === "today"
                  ? "Due today"
                  : `Due ${formatDate(task.dueDate)}`}
            </span>
          </div>
        ) : (
          <span className="note-card__no-date">
            {task.status === "completed" ? "Closed out" : "No deadline"}
          </span>
        )}

        <button
          type="button"
          className="note-card__open"
          aria-label={`Open note: ${displayTitle}`}
          onClick={(e) => {
            e.stopPropagation();
            openEditor();
          }}
        >
          Open
          <ArrowUpRight size={13} aria-hidden="true" />
        </button>
      </footer>
    </article>
  );
};
