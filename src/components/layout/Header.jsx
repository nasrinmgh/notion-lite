import React from "react";
import { PageName } from "../ui/PageName";
import { SearchInput } from "../ui/SearchInput";
import { Button } from "../AddNoteBtn/Button";

export const Header = ({
  handleCreate,
  searchTerm,
  setSearchTerm,
  labels,
  filters,
  setFilters,
  onResetFilters,
  hasActiveFilters,
  sortBy,
  setSortBy,
}) => {
  const handleFilterChange = (name, value) => {
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="w-full flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <SearchInput
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1"
        />
        <Button
          type="primary"
          label="New Note"
          onClick={handleCreate}
          className="shrink-0"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <select
          className="select select-bordered w-full"
          value={filters.label}
          onChange={(e) => handleFilterChange("label", e.target.value)}
        >
          <option value="all">All labels</option>
          {labels.map((label) => (
            <option key={label} value={label}>
              {label}
            </option>
          ))}
        </select>

        <select
          className="select select-bordered w-full"
          value={filters.status}
          onChange={(e) => handleFilterChange("status", e.target.value)}
        >
          <option value="all">All statuses</option>
          <option value="todo">To do</option>
          <option value="in-progress">In progress</option>
          <option value="completed">Completed</option>
        </select>

        <select
          className="select select-bordered w-full"
          value={filters.dueDate}
          onChange={(e) => handleFilterChange("dueDate", e.target.value)}
        >
          <option value="all">All due dates</option>
          <option value="overdue">Overdue</option>
          <option value="today">Today</option>
          <option value="upcoming">Upcoming</option>
          <option value="none">No due date</option>
        </select>

        <select
          className="select select-bordered w-full"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="newest">Sort: Newest</option>
          <option value="oldest">Sort: Oldest</option>
          <option value="due">Sort: Due date</option>
          <option value="title">Sort: Title A-Z</option>
        </select>
      </div>

      {hasActiveFilters && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={onResetFilters}
            className="btn btn-ghost btn-sm"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
};
