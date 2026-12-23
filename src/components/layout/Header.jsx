import {
  ArrowUpDown,
  CalendarClock,
  ChevronDown,
  CircleDashed,
  Plus,
  Tags,
  X,
} from "lucide-react";
import { SearchInput } from "../ui/SearchInput";
import { Button } from "../AddNoteBtn/Button";
import "./Header.css";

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
    <section className="tool-desk" aria-label="Search, filter and sort notes">
      <div className="tool-desk__search-row">
        <SearchInput
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="tool-desk__search"
        />

        <Button
          type="primary"
          label="New note"
          onClick={handleCreate}
          className="new-note-btn"
        >
          <span className="new-note-btn__icon" aria-hidden="true">
            <Plus size={17} strokeWidth={2.6} />
          </span>
          <span>New note</span>
        </Button>
      </div>

      <div className="filter-tray">
        <label className="filter-field">
          <span className="filter-field__caption">
            <Tags size={12} aria-hidden="true" />
            Label
          </span>
          <span className="filter-field__control">
            <select
              value={filters.label}
              onChange={(e) => handleFilterChange("label", e.target.value)}
              aria-label="Filter by label"
            >
              <option value="all">All labels</option>
              {labels.map((label) => (
                <option key={label} value={label}>
                  {label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="filter-field__chevron"
              size={15}
              aria-hidden="true"
            />
          </span>
        </label>

        <label className="filter-field">
          <span className="filter-field__caption">
            <CircleDashed size={12} aria-hidden="true" />
            Status
          </span>
          <span className="filter-field__control">
            <select
              value={filters.status}
              onChange={(e) => handleFilterChange("status", e.target.value)}
              aria-label="Filter by status"
            >
              <option value="all">All statuses</option>
              <option value="todo">To do</option>
              <option value="in-progress">In progress</option>
              <option value="completed">Completed</option>
            </select>
            <ChevronDown
              className="filter-field__chevron"
              size={15}
              aria-hidden="true"
            />
          </span>
        </label>

        <label className="filter-field">
          <span className="filter-field__caption">
            <CalendarClock size={12} aria-hidden="true" />
            Deadline
          </span>
          <span className="filter-field__control">
            <select
              value={filters.dueDate}
              onChange={(e) => handleFilterChange("dueDate", e.target.value)}
              aria-label="Filter by due date"
            >
              <option value="all">Any deadline</option>
              <option value="overdue">Overdue</option>
              <option value="today">Due today</option>
              <option value="upcoming">Upcoming</option>
              <option value="none">No due date</option>
            </select>
            <ChevronDown
              className="filter-field__chevron"
              size={15}
              aria-hidden="true"
            />
          </span>
        </label>

        <label className="filter-field">
          <span className="filter-field__caption">
            <ArrowUpDown size={12} aria-hidden="true" />
            Order
          </span>
          <span className="filter-field__control">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort notes"
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
              <option value="due">By due date</option>
              <option value="title">Title A–Z</option>
            </select>
            <ChevronDown
              className="filter-field__chevron"
              size={15}
              aria-hidden="true"
            />
          </span>
        </label>
      </div>

      {hasActiveFilters && (
        <div className="filter-foot">
          <span className="filter-foot__note">
            Filters are trimming the pile.
          </span>
          <button
            type="button"
            onClick={onResetFilters}
            className="filter-clear"
          >
            <X size={14} aria-hidden="true" />
            Clear filters
          </button>
        </div>
      )}
    </section>
  );
};
