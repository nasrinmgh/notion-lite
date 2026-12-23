import { useState } from "react";
import {
  AlertCircle,
  Check,
  Pencil,
  Plus,
  Tags,
  Trash2,
  X,
} from "lucide-react";
import { Button } from "../AddNoteBtn/Button";
import { PageName } from "../ui/PageName";
import "./LabelsPage.css";

export const LabelsPage = ({
  labels,
  onAddLabel,
  onRenameLabel,
  onDeleteLabel,
}) => {
  const [newLabel, setNewLabel] = useState("");
  const [editingLabel, setEditingLabel] = useState(null);
  const [editValue, setEditValue] = useState("");
  const [addError, setAddError] = useState("");
  const [editError, setEditError] = useState("");

  const handleAdd = () => {
    const value = newLabel.trim();

    if (!value) return;

    const exists = labels.some(
      (label) => label.toLowerCase() === value.toLowerCase(),
    );

    if (exists) {
      setAddError("This label already exists.");
      return;
    }

    onAddLabel(value);
    setNewLabel("");
    setAddError("");
  };

  const startEditing = (label) => {
    setEditingLabel(label);
    setEditValue(label);
    setAddError("");
    setEditError("");
  };

  const cancelEditing = () => {
    setEditingLabel(null);
    setEditValue("");
    setEditError("");
  };

  const handleRename = () => {
    const value = editValue.trim();

    if (!value) return;

    const exists = labels.some(
      (label) =>
        label.toLowerCase() === value.toLowerCase() && label !== editingLabel,
    );

    if (exists) {
      setEditError("This label already exists.");
      return;
    }

    onRenameLabel(editingLabel, value);
    cancelEditing();
  };

  const labelCount = String(labels.length).padStart(2, "0");

  return (
    <div className="page page--labels">
      <PageName
        eyebrow="Desk / Labels"
        title={
          <>
            The label <em>cabinet.</em>
          </>
        }
        description="Name the threads that tie your notes together. Rename or remove a tab and every note follows along."
        aside={
          <div className="paper-stamp" aria-hidden="true">
            <span className="paper-stamp__inner">
              <span>in the</span>
              <strong>Drawer</strong>
              <span>{labelCount} tabs</span>
            </span>
          </div>
        }
      />

      <div className="labels-workbench">
        {/* Add label */}
        <section className="labels-add" aria-labelledby="labels-add-title">
          <span className="labels-add__tape" aria-hidden="true" />

          <div className="labels-add__intro">
            <span className="labels-add__mark" aria-hidden="true">
              <Plus size={21} strokeWidth={2.5} />
            </span>
            <div>
              <p className="labels-add__kicker">Cut a new tab</p>
              <h2 id="labels-add-title">What should we file this under?</h2>
              <p>
                Short and specific works best. It will sit on the edge of any
                note you tag.
              </p>
            </div>
          </div>

          <div className="labels-add__form">
            <label className="label-input-wrap">
              <span className="label-input-caption">Label name</span>
              <input
                type="text"
                value={newLabel}
                onChange={(e) => {
                  setNewLabel(e.target.value);
                  setAddError("");
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleAdd();
                }}
                placeholder="e.g. Garden, Reading, Someday..."
                className="paper-text-input labels-add__input"
              />
            </label>

            <Button type="primary" onClick={handleAdd} className="labels-add__submit">
              <Plus size={17} aria-hidden="true" />
              Add label
            </Button>
          </div>

          {addError && (
            <p className="form-error" role="alert">
              <AlertCircle size={15} aria-hidden="true" />
              {addError}
            </p>
          )}
        </section>

        {/* Label list */}
        <section className="label-cabinet" aria-labelledby="cabinet-title">
          <div className="label-cabinet__head">
            <div className="label-cabinet__title">
              <span aria-hidden="true">
                <Tags size={16} />
              </span>
              <h2 id="cabinet-title">In the drawer</h2>
            </div>
            <span className="label-cabinet__count">{labelCount} tabs</span>
          </div>

          {labels.length === 0 ? (
            <p className="label-cabinet__empty">
              The drawer is empty. Cut your first label above and it will
              appear here.
            </p>
          ) : (
            <div className="label-list">
              {labels.map((label, index) => (
                <div
                  key={label}
                  className={`label-card ${editingLabel === label ? "is-editing" : ""}`}
                  data-tone={index % 4}
                >
                  <span className="label-card__swatch" aria-hidden="true" />
                  <span className="label-card__number" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  {editingLabel === label ? (
                    <>
                      <div className="label-card__edit">
                        <input
                          value={editValue}
                          onChange={(e) => {
                            setEditValue(e.target.value);
                            setEditError("");
                          }}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") handleRename();
                            if (e.key === "Escape") cancelEditing();
                          }}
                          className="label-card__input"
                          aria-label={`Rename ${label}`}
                          aria-invalid={editError ? "true" : undefined}
                          aria-describedby={
                            editError ? `label-edit-error-${index}` : undefined
                          }
                          autoFocus
                        />
                        {editError && (
                          <p
                            id={`label-edit-error-${index}`}
                            className="form-error label-card__error"
                            role="alert"
                          >
                            <AlertCircle size={15} aria-hidden="true" />
                            {editError}
                          </p>
                        )}
                      </div>

                      <div className="label-card__actions">
                        <button
                          type="button"
                          onClick={handleRename}
                          className="label-action label-action--save"
                          aria-label="Save label"
                        >
                          <Check size={17} />
                        </button>

                        <button
                          type="button"
                          onClick={cancelEditing}
                          className="label-action"
                          aria-label="Cancel editing"
                        >
                          <X size={17} />
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <span className="label-card__name">{label}</span>

                      <div className="label-card__actions">
                        <button
                          type="button"
                          onClick={() => startEditing(label)}
                          className="label-action"
                          aria-label={`Rename ${label}`}
                        >
                          <Pencil size={15} />
                        </button>

                        <button
                          type="button"
                          onClick={() => onDeleteLabel(label)}
                          className="label-action label-action--danger"
                          aria-label={`Delete ${label}`}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
