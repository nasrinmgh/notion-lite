import React, { useState, useEffect } from "react";
import { Header } from "./Header";
import { SideBar } from "./SideBar";
import TaskCard from "../TaskCard/TaskCard";
import { TasksContainer } from "../pages/TasksContainer";
import { File, Search } from "lucide-react";
import { EmptyState } from "../ui/EmptyState";
import { LabelsPage } from "../pages/LabelsPage";
import { ProductivityPage } from "../pages/ProductivityPage";
import { Menu } from "lucide-react";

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
  const [filters, setFilters] = useState({
    label: "all",
    status: "all",
    dueDate: "all",
  });
  const [taskEditor, setTaskEditor] = useState(null);
  const [activePage, setActivePage] = useState("notes");
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [labels, setLabels] = useState(() => {
    try {
      const savedLabels = localStorage.getItem("notion-lite-labels");
      return savedLabels
        ? JSON.parse(savedLabels)
        : ["Work", "Home", "School", "Fun"];
    } catch (error) {
      console.error("Could not load labels:", error);
      return ["Work", "Home", "School", "Fun"];
    }
  });

  useEffect(() => {
    localStorage.setItem("notion-lite-labels", JSON.stringify(labels));
  }, [labels]);
  // TO SAVE TASKS IN LOCAL STORAGE
  useEffect(() => {
    try {
      localStorage.setItem("notion-lite-tasks", JSON.stringify(tasks));
    } catch (error) {
      console.error("Could not save tasks:", error);
    }
  }, [tasks]);

  const handleAddLabel = (newLabel) => {
    const trimmedLabel = newLabel.trim();

    if (!trimmedLabel) return;

    const alreadyExists = labels.some(
      (label) => label.toLowerCase() === trimmedLabel.toLowerCase(),
    );

    if (alreadyExists) return;

    setLabels((prev) => [...prev, trimmedLabel]);
  };

  const handleRenameLabel = (oldLabel, newLabel) => {
    const trimmedLabel = newLabel.trim();

    if (!trimmedLabel) return;

    const alreadyExists = labels.some(
      (label) =>
        label.toLowerCase() === trimmedLabel.toLowerCase() &&
        label !== oldLabel,
    );

    if (alreadyExists) return;

    setLabels((prev) =>
      prev.map((label) => (label === oldLabel ? trimmedLabel : label)),
    );

    setTasks((prev) =>
      prev.map((task) => ({
        ...task,
        labels: (task.labels ?? []).map((label) =>
          label === oldLabel ? trimmedLabel : label,
        ),
      })),
    );
  };

  const handleDeleteLabel = (labelToDelete) => {
    setLabels((prev) => prev.filter((label) => label !== labelToDelete));

    setTasks((prev) =>
      prev.map((task) => ({
        ...task,
        labels: (task.labels ?? []).filter((label) => label !== labelToDelete),
      })),
    );
  };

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
  // Search & Filter logic

  const today = new Date();
  const todayDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  const search = searchTerm.trim().toLowerCase();

  const filteredTasks = tasks.filter((task) => {
    // Search
    const matchesSearch =
      (task.title ?? "").toLowerCase().includes(search) ||
      (task.description ?? "").toLowerCase().includes(search);

    // Label
    const matchesLabel =
      filters.label === "all" || (task.labels ?? []).includes(filters.label);

    // Status: tasks without a status are treated as "todo"
    const taskStatus = task.status || "todo";
    const matchesStatus =
      filters.status === "all" || taskStatus === filters.status;

    // Due date
    const dueDate = task.dueDate;
    let matchesDueDate = true;

    if (filters.dueDate === "overdue") {
      matchesDueDate = Boolean(dueDate) && dueDate < todayDate;
    } else if (filters.dueDate === "today") {
      matchesDueDate = dueDate === todayDate;
    } else if (filters.dueDate === "upcoming") {
      matchesDueDate = Boolean(dueDate) && dueDate > todayDate;
    } else if (filters.dueDate === "none") {
      matchesDueDate = !dueDate;
    }

    return matchesSearch && matchesLabel && matchesStatus && matchesDueDate;
  });

  // Keep pinned tasks at the top
  const sortedTasks = [...filteredTasks].sort(
    (a, b) => Number(b.isPinned) - Number(a.isPinned),
  );

  const hasActiveFilters =
    search.length > 0 ||
    filters.label !== "all" ||
    filters.status !== "all" ||
    filters.dueDate !== "all";

  const hasNoResults = tasks.length > 0 && filteredTasks.length === 0;

  const handleResetFilters = () => {
    setSearchTerm("");
    setFilters({
      label: "all",
      status: "all",
      dueDate: "all",
    });
  };

  return (
    <div className="w-full min-h-screen flex flex-col items-center gap-6 px-4 pb-8">
      <div className="w-full max-w-6xl flex flex-col gap-6">
        <div className="w-full flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsDrawerOpen(true)}
            className="btn btn-ghost btn-square shrink-0"
            aria-label="Open sidebar"
          >
            <Menu size={24} />
          </button>

          <span className="text-lg font-bold">Notion Lite</span>
        </div>
      </div>
      {activePage === "notes" && (
        <>
          <Header
            handleCreate={handleCreate}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            labels={labels}
            filters={filters}
            setFilters={setFilters}
            onResetFilters={handleResetFilters}
            hasActiveFilters={hasActiveFilters}
          />
          {tasks.length === 0 && (
            <EmptyState
              icon={File}
              title="No Notes Yet"
              message="Create your first notes to get started"
            />
          )}

          {hasNoResults && (
            <EmptyState
              icon={Search}
              title="No Matching Notes"
              message="Try changing your search or filters."
            />
          )}
          {tasks.length > 0 && filteredTasks.length > 0 && (
            <TasksContainer
              tasks={sortedTasks}
              setTasks={setTasks}
              onDelete={handleDelete}
              setTaskEditor={setTaskEditor}
              onTogglePin={handleTogglePin}
              onUpdateStatus={handleUpdateStatus}
            />
          )}
        </>
      )}

      {activePage === "labels" && (
        <LabelsPage
          labels={labels}
          onAddLabel={handleAddLabel}
          onRenameLabel={handleRenameLabel}
          onDeleteLabel={handleDeleteLabel}
        />
      )}
      {activePage === "productivity" && <ProductivityPage tasks={tasks} />}
      {taskEditor && (
        <div
          className="fixed inset-0 flex items-center justify-center overflow-y-auto
          p-4"
        >
          <TaskCard
            task={taskEditor === "create" ? null : taskEditor}
            onClose={() => setTaskEditor(null)}
            setTaskData={
              taskEditor === "create" ? handleSaveNewTask : handleUpdate
            }
            labels={labels}
          />
        </div>
      )}
      <SideBar
        isLightMode={isLightMode}
        setIsLightMode={setIsLightMode}
        activePage={activePage}
        onNavigate={setActivePage}
        isDrawerOpen={isDrawerOpen}
        setIsDrawerOpen={setIsDrawerOpen}
      />
    </div>
  );
};
