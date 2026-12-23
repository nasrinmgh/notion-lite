import { useState } from "react";
import { TaskPreview } from "./TaskPreview";
import DeleteTaskModal from "../ui/DeleteTaskModal";
import "./TasksContainer.css";

export const TasksContainer = ({
  tasks,
  onDelete,
  setTaskEditor,
  onTogglePin,
  onUpdateStatus,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTaskId, setSelectedTaskId] = useState(null);

  const selectedTask = tasks.find((task) => task.id === selectedTaskId);

  const openDeleteModal = (id) => {
    setSelectedTaskId(id);
    setIsModalOpen(true);
  };

  const closeDeleteModal = () => {
    setIsModalOpen(false);
    setSelectedTaskId(null);
  };

  const handleConfirmDelete = () => {
    if (selectedTaskId) onDelete(selectedTaskId);
    closeDeleteModal();
  };

  return (
    <div className="notes-grid">
      <DeleteTaskModal
        isOpen={isModalOpen}
        taskTitle={selectedTask?.title?.trim() || undefined}
        onCancel={closeDeleteModal}
        onConfirm={handleConfirmDelete}
      />
      {tasks.map((task) => (
        <TaskPreview
          key={task.id}
          task={task}
          onDelete={() => openDeleteModal(task.id)}
          setTaskEditor={setTaskEditor}
          onTogglePin={onTogglePin}
          onUpdateStatus={onUpdateStatus}
        />
      ))}
    </div>
  );
};
