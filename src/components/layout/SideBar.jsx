import React from "react";
import { ToggleMode } from "../Togglemode/ToggleMode";
import { Tags, ChartPie, FileText } from "lucide-react";

export const SideBar = ({
  isLightMode,
  setIsLightMode,
  activePage,
  onNavigate,
}) => {
  const menuItems = [
    { id: "notes", label: "My Notes", icon: FileText },
    { id: "labels", label: "Labels", icon: Tags },
    { id: "productivity", label: "Productivity", icon: ChartPie },
  ];
  const [isDrawerOpen, setIsDrawerOpen] = React.useState(false);

  return (
    <div className="drawer">
      <input
        id="my-drawer-1"
        type="checkbox"
        className="drawer-toggle"
        checked={isDrawerOpen}
        onChange={(e) => setIsDrawerOpen(e.target.checked)}
      />

      <div className="drawer-content">
        <label
          htmlFor="my-drawer-1"
          className="btn btn-ghost drawer-button"
          aria-label="Open sidebar"
        >
          <span className="text-xl">☰</span>
        </label>
      </div>

      <div className="drawer-side z-50">
        <label
          htmlFor="my-drawer-1"
          aria-label="Close sidebar"
          className="drawer-overlay"
        />

        <ul className="menu bg-base-200 text-base-content min-h-full w-72 p-4 gap-2">
          <li className="menu-title">
            <span>Notion Lite</span>
          </li>

          {menuItems.map(({ id, label, icon: Icon }) => (
            <li key={id}>
              <button
                type="button"
                onClick={() => {
                  onNavigate(id);
                  setIsDrawerOpen(false);
                }}
                className={activePage === id ? "active" : ""}
              >
                <Icon size={18} />
                {label}
              </button>
            </li>
          ))}

          <li className="mt-auto">
            <div className="flex items-center justify-between">
              <ToggleMode
                isLightMode={isLightMode}
                setIsLightMode={setIsLightMode}
              />
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
};
