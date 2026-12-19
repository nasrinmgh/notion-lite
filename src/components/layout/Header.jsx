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
}) => {
  const handleFilterChange = (name, value) => {
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="w-full flex flex-col gap-4">
      {/* Page title and main actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <PageName label="Notes" />

        <div className="flex items-center gap-2">
          <SearchInput
            className="w-40 sm:w-64"
            defaultValue={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <Button
            type="primary"
            label="New Note"
            onClick={handleCreate}
            className="w-32"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <select
          className="select select-bordered select-sm w-full sm:w-36"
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
          className="select select-bordered select-sm w-full sm:w-36"
          value={filters.status}
          onChange={(e) => handleFilterChange("status", e.target.value)}
        >
          <option value="all">All statuses</option>
          <option value="todo">To do</option>
          <option value="in-progress">In progress</option>
          <option value="completed">Completed</option>
        </select>

        <select
          className="select select-bordered select-sm w-full sm:w-36"
          value={filters.dueDate}
          onChange={(e) => handleFilterChange("dueDate", e.target.value)}
        >
          <option value="all">All due dates</option>
          <option value="overdue">Overdue</option>
          <option value="today">Today</option>
          <option value="upcoming">Upcoming</option>
          <option value="none">No due date</option>
        </select>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="btn btn-ghost btn-sm"
          >
            Clear filters
          </button>
        )}
      </div>
    </div>
  );
};
