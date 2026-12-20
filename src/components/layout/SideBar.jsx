import { useRef } from "react";
import { ToggleMode } from "../Togglemode/ToggleMode";
import { Tags, ChartPie, FileText, X, Download, Upload } from "lucide-react";

export const SideBar = ({
  isLightMode,
  setIsLightMode,
  activePage,
  onNavigate,
  isDrawerOpen,
  setIsDrawerOpen,
  onExport,
  onImport,
}) => {
  const fileRef = useRef(null);
  const menuItems = [
    { id: "notes", label: "My Notes", icon: FileText },
    { id: "labels", label: "Labels", icon: Tags },
    { id: "productivity", label: "Productivity", icon: ChartPie },
  ];

  const handleNavigate = (id) => {
    onNavigate(id);
    setIsDrawerOpen(false);
  };

  if (!isDrawerOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      <button
        type="button"
        onClick={() => setIsDrawerOpen(false)}
        className="absolute inset-0 bg-black/40"
        aria-label="Close sidebar"
      />

      <aside className="absolute left-0 top-0 flex flex-col w-[min(18rem,85vw)] h-full bg-base-200 text-base-content shadow-xl p-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-lg font-bold">Notion Lite</h2>

          <button
            type="button"
            onClick={() => setIsDrawerOpen(false)}
            className="btn btn-ghost btn-square"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        <ul className="menu gap-2 w-full">
          {menuItems.map(({ id, label, icon: Icon }) => (
            <li key={id}>
              <button
                type="button"
                onClick={() => handleNavigate(id)}
                className={activePage === id ? "active" : ""}
              >
                <Icon size={18} />
                {label}
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-col gap-2 border-t border-base-300 pt-4 mb-4">
          <span className="text-sm font-medium">Backup</span>
          <button
            type="button"
            onClick={onExport}
            className="btn btn-outline btn-sm justify-start gap-2"
          >
            <Download size={16} /> Export data
          </button>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="btn btn-outline btn-sm justify-start gap-2"
          >
            <Upload size={16} /> Import data
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (file) onImport(file);
            }}
          />
        </div>

        <div className="mt-auto border-t border-base-300 pt-4 flex items-center justify-between">
          <span className="text-sm font-medium">Appearance</span>
          <ToggleMode
            isLightMode={isLightMode}
            setIsLightMode={setIsLightMode}
          />
        </div>
      </aside>
    </div>
  );
};
