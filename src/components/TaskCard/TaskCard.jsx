import { useState } from "react";
import { Paperclip, User, Tag, Calendar, XIcon } from "lucide-react";

export default function TaskCard({ onClose, setTaskData, task, labels }) {
  const [title, setTitle] = useState(task?.title || "");
  const [description, setDescription] = useState(task?.description || "");
  // const [isAssignOpen, setIsAssignOpen] = useState(false);
  const [selectedLabels, setSelectedLabels] = useState(task?.labels || []);
  //  const [isLabelOpen, setIsLabelOpen] = useState(false);
  const [dueDate, setDueDate] = useState(task?.dueDate || "");
  // const [isDateOpen, setIsDateOpen] = useState(false);
  const [activeModule, setActiveModule] = useState(null);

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
        status: task.status || "todo",
      });
    } else {
      // Creating new task
      setTaskData({
        id: crypto.randomUUID(),
        title: title.trim(),
        description: description.trim(),
        isPinned: false,
        labels: selectedLabels,
        dueDate: dueDate,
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
  overflow-y-auto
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
        className="w-full bg-transparent placeholder-slate-500 outline-none resize-none mb-6"
      />

      {/* Action buttons */}
      <div className="flex flex-wrap gap-2 sm:gap-3 mb-6">
        {/* Assign */}
        <div className="relative">
          <button
            type="button"
            onClick={() => toggleModule("assign")}
            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-full text-sm transition"
          >
            <User size={16} />
            Assign
          </button>

          {activeModule === "assign" && (
            <div className="absolute bottom-full left-0 mb-2 w-40 bg-slate-800 border border-slate-700 rounded-xl shadow-xl p-2 z-50">
              <button type="button" onClick={() => setActiveModule(null)}>
                Nasrin
              </button>
              <button type="button" onClick={() => setActiveModule(null)}>
                Alex
              </button>
              <button type="button" onClick={() => setActiveModule(null)}>
                Sam
              </button>
            </div>
          )}
        </div>

        {/* Label */}
        <div className="relative">
          <button
            type="button"
            onClick={() => toggleModule("label")}
            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-full text-sm transition"
          >
            <Tag size={16} />
            Label
          </button>

          {activeModule === "label" && (
            <div className="absolute bottom-full left-0 mb-2 w-40 bg-slate-800 border border-slate-700 rounded-xl shadow-xl p-2 z-50">
              {labels.map((label) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => handleLabelToggle(label)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition ${
                    selectedLabels.includes(label)
                      ? "bg-indigo-600 text-white"
                      : "text-slate-300 hover:bg-slate-700"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Due date */}
        <div className="relative">
          <button
            type="button"
            onClick={() => toggleModule("date")}
            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-full text-sm transition"
          >
            <Calendar size={16} />
            Due date
          </button>

          {activeModule === "date" && (
            <div className="absolute bottom-full left-0 mb-2 w-64 bg-slate-800 border border-slate-700 rounded-xl shadow-xl p-3 z-50">
              <label className="block text-sm text-slate-300 mb-2">
                Select a deadline
              </label>

              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full bg-slate-900 text-slate-200 border border-slate-700 rounded-lg p-2 outline-none"
              />

              {dueDate && (
                <button
                  type="button"
                  onClick={() => setDueDate("")}
                  className="text-xs text-red-400 hover:text-red-300 mt-3"
                >
                  Remove deadline
                </button>
              )}
            </div>
          )}
        </div>
      </div>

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
