import { useRef, useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  CalendarDays,
  Check,
  NotebookPen,
  Paperclip,
  Plus,
  Tag,
  User,
  X,
} from "lucide-react";
import { DatePicker } from "./DatePicker";
import { useDialogA11y } from "../../hooks/useDialogA11y";
import { createId } from "../../utils/data";
import "./TaskCard.css";

export default function TaskCard({ onClose, setTaskData, task, labels }) {
  const dialogRef = useRef(null);
  const titleInputRef = useRef(null);
  const descriptionRef = useRef(null);

  const [title, setTitle] = useState(task?.title || "");
  const [description, setDescription] = useState(task?.description || "");
  const [descriptionError, setDescriptionError] = useState("");
  // const [isAssignOpen, setIsAssignOpen] = useState(false);
  const [selectedLabels, setSelectedLabels] = useState(task?.labels || []);
  //  const [isLabelOpen, setIsLabelOpen] = useState(false);
  const [dueDate, setDueDate] = useState(task?.dueDate || "");
  // const [isDateOpen, setIsDateOpen] = useState(false);
  const [activeModule, setActiveModule] = useState(null);
  const [checklist, setChecklist] = useState(task?.checklist || []);
  const [newItem, setNewItem] = useState("");

  useDialogA11y({
    containerRef: dialogRef,
    initialFocusRef: titleInputRef,
    onClose,
  });

  const addItem = () => {
    const text = newItem.trim();
    if (!text) return;
    setChecklist((prev) => [
      ...prev,
      { id: createId(), text, done: false },
    ]);
    setNewItem("");
  };
  const toggleItem = (id) =>
    setChecklist((prev) =>
      prev.map((i) => (i.id === id ? { ...i, done: !i.done } : i)),
    );
  const removeItem = (id) =>
    setChecklist((prev) => prev.filter((i) => i.id !== id));

  const toggleModule = (module) => {
    setActiveModule((prev) => (prev === module ? null : module));
  };

  const handleSubmit = () => {
    if (!description.trim()) {
      setDescriptionError("Write the note before saving it.");
      descriptionRef.current?.focus();
      return;
    }

    if (task) {
      // Editing existing task
      setTaskData({
        ...task,
        title: title.trim(),
        description: description.trim(),
        labels: selectedLabels,
        dueDate: dueDate,
        checklist: checklist,
        status: task.status || "todo",
      });
    } else {
      // Creating new task
      setTaskData({
        id: createId(),
        title: title.trim(),
        description: description.trim(),
        createdAt: Date.now(),
        isPinned: false,
        labels: selectedLabels,
        dueDate: dueDate,
        checklist: checklist,
        status: "todo",
      });
    }

    onClose();
  };

  const handleLabelToggle = (label) => {
    setSelectedLabels((prev) =>
      prev.includes(label)
        ? prev.filter((item) => item !== label)
        : [...prev, label],
    );
  };

  const doneItems = checklist.filter((item) => item.done).length;

  return (
    <div
      ref={dialogRef}
      tabIndex={-1}
      className="note-editor"
      role="dialog"
      aria-modal="true"
      aria-labelledby="note-editor-title"
    >
      <div className="note-editor__band">
        <div className="note-editor__band-copy">
          <span className="note-editor__band-mark" aria-hidden="true">
            <NotebookPen size={15} />
          </span>
          <span>Note editor</span>
          <span className="note-editor__band-sep" aria-hidden="true">
            /
          </span>
          <span>{task ? "Edit leaf" : "Fresh sheet"}</span>
        </div>

        <button
          type="button"
          onClick={() => onClose()}
          className="note-editor__close"
          aria-label="Close note editor"
        >
          <X size={18} />
        </button>
      </div>

      <div className="note-editor__scroll">
        <h2 id="note-editor-title" className="note-editor__heading">
          {task ? (
            <>
              Back at <em>this leaf.</em>
            </>
          ) : (
            <>
              A fresh <em>sheet.</em>
            </>
          )}
        </h2>

        {/* Title */}
        <div className="editor-field">
          <label htmlFor="note-title" className="editor-label">
            Title <span>optional</span>
          </label>
          <input
            ref={titleInputRef}
            id="note-title"
            type="text"
            placeholder="Name this thought..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="editor-title-input"
          />
        </div>

        {/* Description */}
        <div className="editor-field">
          <label htmlFor="note-description" className="editor-label">
            The note <span>required</span>
          </label>
          <textarea
            ref={descriptionRef}
            id="note-description"
            placeholder="Write it down before it drifts away..."
            value={description}
            onChange={(e) => {
              setDescription(e.target.value);
              if (descriptionError) setDescriptionError("");
            }}
            rows={4}
            className="editor-desc-input"
            aria-invalid={descriptionError ? "true" : undefined}
            aria-describedby={
              descriptionError ? "note-description-error" : undefined
            }
          />
          {descriptionError && (
            <p
              id="note-description-error"
              className="editor-error"
              role="alert"
            >
              <AlertCircle size={15} aria-hidden="true" />
              {descriptionError}
            </p>
          )}
        </div>

        {/* Checklist */}
        <section
          className="editor-checklist"
          aria-labelledby="editor-checklist-title"
        >
          <div className="editor-section-head">
            <span id="editor-checklist-title" className="editor-label">
              Checklist <span>press Enter to add</span>
            </span>
            <span className="editor-count">
              {doneItems}/{checklist.length} ticked
            </span>
          </div>

          {checklist.length > 0 && (
            <div className="editor-checks">
              {checklist.map((item) => (
                <div key={item.id} className="editor-check">
                  <label className="editor-check__label">
                    <input
                      type="checkbox"
                      checked={item.done}
                      onChange={() => toggleItem(item.id)}
                      className="editor-check__input"
                    />
                    <span className="editor-check__box" aria-hidden="true">
                      <Check size={13} strokeWidth={3} />
                    </span>
                    <span
                      className={`editor-check__text ${item.done ? "is-done" : ""}`}
                    >
                      {item.text}
                    </span>
                  </label>

                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    className="editor-check__remove"
                    aria-label={`Remove ${item.text}`}
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="editor-new-item">
            <Plus
              className="editor-new-item__icon"
              size={16}
              aria-hidden="true"
            />
            <input
              type="text"
              value={newItem}
              onChange={(e) => setNewItem(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") addItem();
              }}
              placeholder="Add a checklist item..."
              aria-label="New checklist item"
              className="editor-new-item__input"
            />
            <span className="editor-new-item__hint" aria-hidden="true">
              ↵
            </span>
          </div>
        </section>

        {/* Action chips */}
        <section className="editor-modules" aria-label="Note details">
          <div className="editor-modules__chips">
            {[
              { id: "assign", label: "Assign", icon: User },
              { id: "label", label: "Label", icon: Tag },
              { id: "date", label: "Due date", icon: CalendarDays },
            ].map(({ id, label, icon }) => {
              const Icon = icon;

              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => toggleModule(id)}
                  aria-expanded={activeModule === id}
                  className={`editor-chip ${activeModule === id ? "is-active" : ""}`}
                >
                  <Icon size={15} aria-hidden="true" />
                  {label}
                </button>
              );
            })}
          </div>

          {/* Inline panel for the active action */}
          {activeModule && (
            <div className="editor-panel" data-module={activeModule}>
              {activeModule === "assign" && (
                <div className="editor-assign">
                  <p className="editor-panel__note">
                    Passing the page along is not wired up yet.
                  </p>
                  {["Nasrin", "Alex", "Sam"].map((name) => (
                    <button
                      key={name}
                      type="button"
                      disabled
                      className="editor-assign__item"
                    >
                      <span className="editor-assign__avatar" aria-hidden="true">
                        {name.charAt(0)}
                      </span>
                      <span>{name}</span>
                      <span className="editor-assign__pick" aria-hidden="true">
                        Pick
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {activeModule === "label" &&
                (labels.length > 0 ? (
                  <div className="editor-labels">
                    {labels.map((label) => {
                      const isSelected = selectedLabels.includes(label);

                      return (
                        <button
                          key={label}
                          type="button"
                          onClick={() => handleLabelToggle(label)}
                          aria-pressed={isSelected}
                          className={`editor-label-chip ${isSelected ? "is-selected" : ""}`}
                        >
                          {isSelected && (
                            <Check size={12} aria-hidden="true" />
                          )}
                          {label}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <p className="editor-panel__empty">
                    No labels in the cabinet yet. Add some from the Labels
                    page.
                  </p>
                ))}

              {activeModule === "date" && (
                <DatePicker dueDate={dueDate} setDueDate={setDueDate} />
              )}
            </div>
          )}
        </section>

        {/* Bottom row */}
        <div className="note-editor__foot">
          <button
            type="button"
            className="editor-attach"
            disabled
            title="File attachments are coming soon"
          >
            <Paperclip size={16} aria-hidden="true" />
            <span>Attach a file</span>
            <small>soon</small>
          </button>

          <button
            type="button"
            onClick={() => handleSubmit()}
            className="editor-submit"
          >
            <span>{task ? "Save changes" : "Create note"}</span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
