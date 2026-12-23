import { Search } from "lucide-react";
import "./SearchInput.css";

export const SearchInput = ({ value, onChange, className = "" }) => (
  <label className={`search-field ${className}`}>
    <span className="search-field__icon" aria-hidden="true">
      <Search size={19} strokeWidth={2.2} />
    </span>

    <span className="search-field__body">
      <span className="search-field__label">Look through the desk</span>
      <input
        type="search"
        value={value}
        onChange={onChange}
        placeholder="Search notes by title or line..."
        aria-label="Search notes"
        className="search-field__input"
      />
    </span>
  </label>
);
