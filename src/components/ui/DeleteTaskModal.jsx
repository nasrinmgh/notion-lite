import { useRef } from "react";
import { AlertCircle, Trash2, X } from "lucide-react";
import { useDialogA11y } from "../../hooks/useDialogA11y";
import "./DeleteTaskModal.css";

const DeleteTaskModal = ({ isOpen, onConfirm, onCancel, taskTitle }) => {
  const dialogRef = useRef(null);
  const cancelButtonRef = useRef(null);

  useDialogA11y({
    active: isOpen,
    onClose: onCancel,
    containerRef: dialogRef,
    initialFocusRef: cancelButtonRef,
  });

  if (!isOpen) return null;

  return (
    <div className="confirm-layer">
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="confirm-card"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="delete-note-title"
        aria-describedby="delete-note-copy"
      >
        <span className="confirm-card__tape" aria-hidden="true" />

        <div className="confirm-card__top">
          <span className="confirm-card__mark" aria-hidden="true">
            <AlertCircle size={26} strokeWidth={2} />
          </span>
          <button
            type="button"
            onClick={onCancel}
            className="icon-button confirm-card__close"
            aria-label="Close delete dialog"
          >
            <X size={17} />
          </button>
        </div>

        <p className="eyebrow confirm-card__eyebrow">
          <span className="eyebrow__rule" aria-hidden="true" />
          Before you tear it out
        </p>

        <h2 id="delete-note-title" className="confirm-card__title">
          Delete this note?
        </h2>

        <p id="delete-note-copy" className="confirm-card__copy">
          Are you sure you want to delete{" "}
          <strong>{taskTitle || "this note"}</strong>? It will be gone for good
          - no recycle bin, no undo.
        </p>

        <div className="confirm-card__actions">
          <button
            ref={cancelButtonRef}
            type="button"
            onClick={onCancel}
            className="confirm-btn confirm-btn--quiet"
          >
            Keep it
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className="confirm-btn confirm-btn--danger"
          >
            <Trash2 size={15} aria-hidden="true" />
            Delete note
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteTaskModal;
