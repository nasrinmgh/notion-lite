import React, { useState, useEffect } from "react";
import { Header } from "./Header";
import { SideBar } from "./SideBar";
import TaskCard from "../TaskCard/TaskCard";
import { TasksContainer } from "../pages/TasksContainer";
import { File, Search } from "lucide-react";
import { EmptyState } from "../ui/EmptyState";

export const AppLayout = ({ isLightMode, setIsLightMode }) => {
  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem("notion-lite-tasks");

      return savedTasks ? JSON.parse(savedTasks) : [];
    } catch (error) {
      console.error("Could not load tasks:", error);
      return [];
    }
  });
  const [searchTerm, setSearchTerm] = useState("");
  const [taskEditor, setTaskEditor] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem("notion-lite-tasks", JSON.stringify(tasks));
    } catch (error) {
      console.error("Could not save tasks:", error);
    }
  }, [tasks]);

  const handleCreate = () => {
    setTaskEditor("create");
  };
  const handleSaveNewTask = (newTask) => {
    setTasks((prev) => [...prev, newTask]);
    setTaskEditor(null);
  };
  const handleDelete = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };
  const handleUpdate = (updated) => {
    setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
    setTaskEditor(null);
  };
  const handleTogglePin = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, isPinned: !task.isPinned } : task,
      ),
    );
  };
  const handleUpdateStatus = (id, status) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, status } : task)),
    );
  };
  // * Search & Filter  logics * //
  const search = searchTerm.trim().toLowerCase();
  const isSearching = search.length > 0;
  const filteredTasks = tasks.filter((task) => {
    return (
      task.title.toLowerCase().includes(search) ||
      task.description.toLowerCase().includes(search)
    );
  });
  const sortedTasks = [...filteredTasks].sort(
    (a, b) => Number(b.isPinned) - Number(a.isPinned),
  );

  const hasNoResults = isSearching && filteredTasks.length === 0;

  return (
    <div className=" flex flex-col items-center justify-center gap-6">
      <Header
        isLightMode={isLightMode}
        setIsLightMode={setIsLightMode}
        handleCreate={handleCreate}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />
      {tasks.length === 0 && (
        <EmptyState
          icon={File}
          title={"No Notes Yet"}
          message={"Create your first notes to get started"}
        />
      )}
      {hasNoResults && (
        <EmptyState
          icon={Search}
          title={"No Notes Found"}
          message={"Try a different search item"}
        />
      )}
      {!hasNoResults && tasks.length > 0 && (
        <TasksContainer
          tasks={sortedTasks}
          setTasks={setTasks}
          onDelete={handleDelete}
          setTaskEditor={setTaskEditor}
          onTogglePin={handleTogglePin}
          onUpdateStatus={handleUpdateStatus}
        />
      )}
      {taskEditor && (
        <div className="fixed inset-0 flex items-center justify-center">
          <TaskCard
            task={taskEditor === "create" ? null : taskEditor}
            onClose={() => setTaskEditor(null)}
            setTaskData={
              taskEditor === "create" ? handleSaveNewTask : handleUpdate
            }
          />
        </div>
      )}
      <SideBar />
    </div>
  );
};
