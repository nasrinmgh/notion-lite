import { useState } from "react";
import { Plus, Pencil, Trash2, Check, X } from "lucide-react";

export const LabelsPage = ({
  labels,
  onAddLabel,
  onRenameLabel,
  onDeleteLabel,
}) => {
  const [newLabel, setNewLabel] = useState("");
  const [editingLabel, setEditingLabel] = useState(null);
  const [editValue, setEditValue] = useState("");
  const [error, setError] = useState("");

  const handleAdd = () => {
    const value = newLabel.trim();

    if (!value) return;

    const exists = labels.some(
      (label) => label.toLowerCase() === value.toLowerCase(),
    );

    if (exists) {
      setError("This label already exists.");
      return;
    }

    onAddLabel(value);
    setNewLabel("");
    setError("");
  };

  const startEditing = (label) => {
    setEditingLabel(label);
    setEditValue(label);
    setError("");
  };

  const handleRename = () => {
    const value = editValue.trim();

    if (!value) return;

    const exists = labels.some(
      (label) =>
        label.toLowerCase() === value.toLowerCase() && label !== editingLabel,
    );

    if (exists) {
      setError("This label already exists.");
      return;
    }

    onRenameLabel(editingLabel, value);
    setEditingLabel(null);
    setEditValue("");
    setError("");
  };

  return (
    <div className="w-full max-w-xl mx-auto px-4 sm:px-6 py-6">
      <h2 className="text-2xl font-bold">Manage Labels</h2>

      <p className="mt-2 text-slate-500">
        Create and organize your note labels.
      </p>

      {/* Add label */}
      <div className="flex flex-col sm:flex-row gap-2 mt-6">
        <input
          type="text"
          value={newLabel}
          onChange={(e) => {
            setNewLabel(e.target.value);
            setError("");
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleAdd();
          }}
          placeholder="Enter a label name"
          className="input input-bordered flex-1"
        />

        <button type="button" onClick={handleAdd} className="btn btn-primary">
          <Plus size={18} />
          Add
        </button>
      </div>

      {error && <p className="text-error text-sm mt-2">{error}</p>}

      {/* Label list */}
      <div className="mt-6 space-y-3">
        {labels.map((label) => (
          <div
            key={label}
            className="flex items-center justify-between gap-3 p-3 rounded-lg bg-base-200"
          >
            {editingLabel === label ? (
              <>
                <input
                  value={editValue}
                  onChange={(e) => {
                    setEditValue(e.target.value);
                    setError("");
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleRename();
                    if (e.key === "Escape") setEditingLabel(null);
                  }}
                  className="input input-bordered input-sm flex-1"
                  autoFocus
                />

                <button
                  type="button"
                  onClick={handleRename}
                  className="btn btn-ghost btn-sm text-success"
                  aria-label="Save label"
                >
                  <Check size={18} />
                </button>

                <button
                  type="button"
                  onClick={() => setEditingLabel(null)}
                  className="btn btn-ghost btn-sm"
                  aria-label="Cancel editing"
                >
                  <X size={18} />
                </button>
              </>
            ) : (
              <>
                <span className="font-medium">{label}</span>

                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => startEditing(label)}
                    className="btn btn-ghost btn-sm"
                    aria-label={`Rename ${label}`}
                  >
                    <Pencil size={16} />
                  </button>

                  <button
                    type="button"
                    onClick={() => onDeleteLabel(label)}
                    className="btn btn-ghost btn-sm text-error"
                    aria-label={`Delete ${label}`}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
