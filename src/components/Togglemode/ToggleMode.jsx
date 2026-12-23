import { Moon, Sun } from "lucide-react";
import "./ToggleMode.css";

export const ToggleMode = ({ isLightMode, setIsLightMode }) => {
  function changemode() {
    setIsLightMode(!isLightMode);
  }

  return (
    <label className="theme-switch">
      <input
        type="checkbox"
        checked={!isLightMode}
        onChange={changemode}
        className="theme-switch__input"
        aria-label="Use dark appearance"
      />

      <span className="theme-switch__track" aria-hidden="true">
        <span className="theme-switch__icon theme-switch__icon--sun">
          <Sun size={13} strokeWidth={2.4} />
        </span>
        <span className="theme-switch__icon theme-switch__icon--moon">
          <Moon size={13} strokeWidth={2.4} />
        </span>
        <span className="theme-switch__knob" />
      </span>
    </label>
  );
};
