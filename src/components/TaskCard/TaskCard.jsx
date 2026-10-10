import { useState } from "react";
import { Paperclip, User, Tag, Calendar, XIcon } from "lucide-react";

export default function TaskCard({ onClose, setTaskData, task }) {
  const [title, setTitle] = useState(task?.title || "");
  const [description, setDescription] = useState(task?.description || "");
  const [isAssignOpen, setIsAssignOpen] = useState(false);

  const handleSubmit = () => {
    if (!description.trim()) return;

    if (task) {
      // Editing existing task
      setTaskData({
        ...task,
        title: title.trim(),
        description: description.trim(),
      });
    } else {
      // Creating new task
      setTaskData({
        id: crypto.randomUUID(),
        title: title.trim(),
        description: description.trim(),
        isPinned: false,
      });
    }

    onClose();
  };

  return (
    <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-xl p-6 text-slate-300">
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
      <div className="flex gap-3 mb-6">
        <button
          type="button"
          onClick={() => setIsAssignOpen((prev) => !prev)}
          className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-full text-sm transition"
        >
          <User size={16} />
          Assign
        </button>
        {isAssignOpen && (
          <div>
            <button type="button">Nasrin</button>
            <button type="button">Alex</button>
            <button type="button">Sam</button>
          </div>
        )}
        <button className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-full text-sm transition">
          <Tag size={16} />
          Label
        </button>

        <button className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-full text-sm transition">
          <Calendar size={16} />
          Due date
        </button>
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
