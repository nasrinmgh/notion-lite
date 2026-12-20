import { useState } from "react";
import { Paperclip, User, Tag, Calendar, XIcon } from "lucide-react";
import { DatePicker } from "./DatePicker";

export default function TaskCard({ onClose, setTaskData, task, labels }) {
  const [title, setTitle] = useState(task?.title || "");
  const [description, setDescription] = useState(task?.description || "");
  // const [isAssignOpen, setIsAssignOpen] = useState(false);
  const [selectedLabels, setSelectedLabels] = useState(task?.labels || []);
  //  const [isLabelOpen, setIsLabelOpen] = useState(false);
  const [dueDate, setDueDate] = useState(task?.dueDate || "");
  // const [isDateOpen, setIsDateOpen] = useState(false);
  const [activeModule, setActiveModule] = useState(null);
  const [checklist, setChecklist] = useState(task?.checklist || []);
  const [newItem, setNewItem] = useState("");

  const addItem = () => {
    const text = newItem.trim();
    if (!text) return;
    setChecklist((prev) => [
      ...prev,
      { id: crypto.randomUUID(), text, done: false },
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
    if (!description.trim()) return;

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
        id: crypto.randomUUID(),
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

  return (
    <div
      className="
    w-[calc(100%-2rem)]
    max-w-lg
    max-h-[calc(100dvh-2rem)]
    overflow-y-auto overflow-x-hidden
    bg-slate-900
    border border-slate-800
    rounded-2xl
    shadow-xl
    p-4 sm:p-5
    text-slate-300
"
    >
      {/* Title */}
      <div className="flex flex-row items-baseline justify-around">
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full bg-transparent text-lg placeholder-slate-500 outline-none mb-4"
        />
        <button
          onClick={() => onClose()}
          className="flex items-center gap-2 hover:text-slate-700 text-sm transition"
        >
          <XIcon size={14} />
        </button>
      </div>
      {/* Description */}
      <textarea
        placeholder="Start writing..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        rows={3}
        className="w-full bg-transparent placeholder-slate-500 outline-none resize-none mb-4"
      />
      {/* Checklist */}
      <div className="mb-6 flex flex-col gap-2">
        {checklist.map((item) => (
          <div key={item.id} className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={item.done}
              onChange={() => toggleItem(item.id)}
              className="checkbox checkbox-sm checkbox-primary"
            />
            <span
              className={`min-w-0 flex-1 break-words text-sm ${item.done ? "line-through text-slate-500" : ""}`}
            >
              {item.text}
            </span>
            <button
              type="button"
              onClick={() => removeItem(item.id)}
              className="p-1 text-slate-500 hover:text-red-400"
              aria-label={`Remove ${item.text}`}
            >
              <XIcon size={14} />
            </button>
          </div>
        ))}

        <input
          type="text"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") addItem();
          }}
          placeholder="+ Add a checklist item"
          className="w-full bg-transparent text-sm placeholder-slate-500 outline-none"
        />
      </div>

      {/* Action buttons */}
      <div className="flex flex-wrap gap-2 sm:gap-3 mb-4">
        {[
          { id: "assign", label: "Assign", icon: User },
          { id: "label", label: "Label", icon: Tag },
          { id: "date", label: "Due date", icon: Calendar },
        ].map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => toggleModule(id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm transition ${
              activeModule === id
                ? "bg-indigo-600 text-white"
                : "bg-slate-800 hover:bg-slate-700"
            }`}
          >
            <Icon size={16} />
            {label}
          </button>
        ))}
      </div>

      {/* Inline panel for the active action */}
      {activeModule && (
        <div className="mb-6 rounded-xl border border-slate-700 bg-slate-800 p-3">
          {activeModule === "assign" && (
            <div className="flex flex-col gap-1">
              {["Nasrin", "Alex", "Sam"].map((name) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => setActiveModule(null)}
                  className="w-full text-left px-3 py-2 rounded-lg text-sm hover:bg-slate-700 transition"
                >
                  {name}
                </button>
              ))}
            </div>
          )}

          {activeModule === "label" && (
            <div className="flex flex-wrap gap-2">
              {labels.map((label) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => handleLabelToggle(label)}
                  className={`px-3 py-1.5 rounded-full text-sm transition ${
                    selectedLabels.includes(label)
                      ? "bg-indigo-600 text-white"
                      : "bg-slate-700 text-slate-300 hover:bg-slate-600"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          )}

          {activeModule === "date" && (
            <DatePicker
              onClick={() => setDueDate(date)}
              dueDate={dueDate}
              setDueDate={setDueDate}
            />
          )}
        </div>
      )}
      {/* Bottom row */}
      <div className="flex items-center justify-between border-t border-slate-800 pt-4">
        <button className="flex items-center gap-2 text-slate-400 hover:text-slate-200 transition text-sm">
          <Paperclip size={16} />
          Attach a file
        </button>

        <button
          onClick={() => handleSubmit()}
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2 rounded-lg font-medium transition"
        >
          {task ? "Save changes" : "Create"}
        </button>
      </div>
    </div>
  );
}
