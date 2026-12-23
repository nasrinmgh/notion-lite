import { useState } from "react";
import { Header } from "./Header";
import { SideBar } from "./SideBar";
import TaskCard from "../TaskCard/TaskCard";
import { TasksContainer } from "../pages/TasksContainer";
import { FileText, Menu, Search } from "lucide-react";
import { EmptyState } from "../ui/EmptyState";
import { LabelsPage } from "../pages/LabelsPage";
import { ProductivityPage } from "../pages/ProductivityPage";
import { useLocalStorage } from "../../hooks/useLocalStorage";
import {
  DEFAULT_LABELS,
  normalizeStoredLabels,
  normalizeStoredTasks,
  parseBackup,
} from "../../utils/data";

export const AppLayout = ({ isLightMode, setIsLightMode }) => {
  const [tasks, setTasks] = useLocalStorage(
    "notion-lite-tasks",
    [],
    normalizeStoredTasks,
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [filters, setFilters] = useState({
    label: "all",
    status: "all",
    dueDate: "all",
  });
  const [taskEditor, setTaskEditor] = useState(null);
  const [activePage, setActivePage] = useState("notes");
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [labels, setLabels] = useLocalStorage(
    "notion-lite-labels",
    DEFAULT_LABELS,
    normalizeStoredLabels,
  );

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

    setFilters((prev) =>
      prev.label === oldLabel ? { ...prev, label: trimmedLabel } : prev,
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

    setFilters((prev) =>
      prev.label === labelToDelete ? { ...prev, label: "all" } : prev,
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

  const handleExport = () => {
    const blob = new Blob([JSON.stringify({ tasks, labels }, null, 2)], {
      type: "application/json",
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `notion-lite-backup-${todayDate}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const handleImport = async (file) => {
    try {
      const data = JSON.parse(await file.text());
      const backup = parseBackup(data);

      if (
        !window.confirm(
          "This will replace your current notes and labels. Continue?",
        )
      )
        return;

      setTasks(backup.tasks);
      setLabels(backup.labels);
      setFilters((prev) => ({
        ...prev,
        label:
          prev.label === "all" || backup.labels.includes(prev.label)
            ? prev.label
            : "all",
      }));
      setTaskEditor(null);
    } catch {
      window.alert("That file isn't a valid Notion Lite backup.");
    }
  };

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

    // Due date (completed notes no longer count as overdue or upcoming)
    const dueDate = task.dueDate;
    const isCompleted = taskStatus === "completed";
    let matchesDueDate = true;

    if (filters.dueDate === "overdue") {
      matchesDueDate =
        !isCompleted && Boolean(dueDate) && dueDate < todayDate;
    } else if (filters.dueDate === "today") {
      matchesDueDate = !isCompleted && dueDate === todayDate;
    } else if (filters.dueDate === "upcoming") {
      matchesDueDate =
        !isCompleted && Boolean(dueDate) && dueDate > todayDate;
    } else if (filters.dueDate === "none") {
      matchesDueDate = !dueDate;
    }

    return matchesSearch && matchesLabel && matchesStatus && matchesDueDate;
  });

  // Keep pinned tasks at the top
  const sortFns = {
    newest: (a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0),
    oldest: (a, b) => (a.createdAt ?? 0) - (b.createdAt ?? 0),
    due: (a, b) => (a.dueDate || "9999").localeCompare(b.dueDate || "9999"),
    title: (a, b) => (a.title ?? "").localeCompare(b.title ?? ""),
  };

  // Pinned first, then the chosen sort
  const sortedTasks = [...filteredTasks].sort(
    (a, b) => Number(b.isPinned) - Number(a.isPinned) || sortFns[sortBy](a, b),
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

  const hasTasks = tasks.length > 0;

  return (
    <div className="app-shell">
      <div className="app-stage">
        <header className="mobile-topbar">
          <button
            type="button"
            onClick={() => setIsDrawerOpen(true)}
            className="mobile-menu-btn"
            aria-label="Open sidebar"
          >
            <Menu size={21} strokeWidth={2.2} />
          </button>

          <div className="mobile-brand" aria-label="Notion Lite">
            <span className="mobile-brand__mark" aria-hidden="true">
              N
            </span>
            <span className="mobile-brand__name">Notion Lite</span>
          </div>

          <span className="mobile-topbar__tag" aria-hidden="true">
            Paper desk
          </span>
        </header>

        <div className="app-frame">
          <main className="desk-main">
            {activePage === "notes" && (
              <div className="page page--notes">
                <section className="notes-intro">
                  <div className="notes-intro__copy">
                    <p className="eyebrow">
                      <span className="eyebrow__rule" aria-hidden="true" />
                      <span>Desk / Notes</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {hasTasks
                          ? `${filteredTasks.length} of ${tasks.length} in view`
                          : "A quiet sheet"}
                      </span>
                    </p>
                    <h1 className="page-title">
                      Loose leaves &amp; <em>big plans.</em>
                    </h1>
                    <p className="page-sub">
                      Everything you scribbled down, kept exactly where you left
                      it — on this device and nowhere else.
                    </p>
                  </div>

                  <div
                    className="paper-stamp notes-intro__stamp"
                    aria-hidden="true"
                  >
                    <span className="paper-stamp__inner">
                      <span>local</span>
                      <strong>Only</strong>
                      <span>no cloud</span>
                    </span>
                  </div>
                </section>

                <Header
                  handleCreate={handleCreate}
                  searchTerm={searchTerm}
                  setSearchTerm={setSearchTerm}
                  labels={labels}
                  filters={filters}
                  setFilters={setFilters}
                  onResetFilters={handleResetFilters}
                  hasActiveFilters={hasActiveFilters}
                  sortBy={sortBy}
                  setSortBy={setSortBy}
                />

                {tasks.length === 0 && (
                  <EmptyState
                    icon={FileText}
                    title="A clean sheet."
                    message="Nothing on the desk yet. Start your first note and make a mark."
                  />
                )}
                {hasNoResults && (
                  <EmptyState
                    icon={Search}
                    title="No notes in that pile."
                    message="Try a different word, or loosen the filters and let the pages breathe."
                  />
                )}
                {tasks.length > 0 && filteredTasks.length > 0 && (
                  <TasksContainer
                    tasks={sortedTasks}
                    onDelete={handleDelete}
                    setTaskEditor={setTaskEditor}
                    onTogglePin={handleTogglePin}
                    onUpdateStatus={handleUpdateStatus}
                  />
                )}
              </div>
            )}

            {activePage === "labels" && (
              <LabelsPage
                labels={labels}
                onAddLabel={handleAddLabel}
                onRenameLabel={handleRenameLabel}
                onDeleteLabel={handleDeleteLabel}
              />
            )}

            {activePage === "productivity" && (
              <ProductivityPage tasks={tasks} />
            )}
          </main>

          <footer className="desk-footer">
            <span>Notion Lite / Paper Desk</span>
            <span className="desk-footer__dot" aria-hidden="true">
              ✦
            </span>
            <span>Kept on this device — no clouds involved</span>
          </footer>
        </div>
      </div>

      {/* Overlays stay outside the container */}
      {taskEditor && (
        <div className="editor-overlay">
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
        onExport={handleExport}
        onImport={handleImport}
      />
    </div>
  );
};
