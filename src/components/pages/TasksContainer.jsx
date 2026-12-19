import React from "react";
import { useState } from "react";
import { TaskPreview } from "./TaskPreview";
import DeleteTaskModal from "../ui/DeleteTaskModal";

export const TasksContainer = ({
  tasks,
  setTasks,
  setTaskEditor,
  onTogglePin,
  onUpdateStatus,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTaskId, setSelectedTaskId] = useState(null);

  const openDeleteModal = (id) => {
    setSelectedTaskId(id);
    setIsModalOpen(true);
  };

  const handleConfirmDelete = () => {
    setTasks((prev) => prev.filter((task) => task.id !== selectedTaskId));
    setIsModalOpen(false);
  };

  return (
    <div
      className="
  grid
  grid-cols-1
  sm:grid-cols-2
  xl:grid-cols-3
  gap-4
  w-full
"
    >
      <DeleteTaskModal
        isOpen={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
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
