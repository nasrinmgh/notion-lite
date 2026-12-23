import { useRef } from "react";
import {
  ArrowUpRight,
  ChartPie,
  Download,
  FileText,
  Tags,
  Upload,
  X,
} from "lucide-react";
import { ToggleMode } from "../Togglemode/ToggleMode";
import { useDialogA11y } from "../../hooks/useDialogA11y";
import { useRandomQuote } from "../../hooks/useRandomQuote";
import "./SideBar.css";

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
  const railRef = useRef(null);
  const closeButtonRef = useRef(null);

  useDialogA11y({
    active: isDrawerOpen,
    onClose: () => setIsDrawerOpen(false),
    containerRef: railRef,
    initialFocusRef: closeButtonRef,
  });

  const { quote, author, status: quoteStatus } = useRandomQuote();

  const menuItems = [
    {
      id: "notes",
      label: "Notes",
      hint: "Loose leaves",
      icon: FileText,
    },
    {
      id: "labels",
      label: "Labels",
      hint: "The cabinet",
      icon: Tags,
    },
    {
      id: "productivity",
      label: "Productivity",
      hint: "The ledger",
      icon: ChartPie,
    },
  ];

  const handleNavigate = (id) => {
    onNavigate(id);
    setIsDrawerOpen(false);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsDrawerOpen(false)}
        className={`rail-scrim ${isDrawerOpen ? "is-open" : ""}`}
        aria-label="Close sidebar"
        aria-hidden={!isDrawerOpen}
        tabIndex={isDrawerOpen ? 0 : -1}
      />

      <aside
        ref={railRef}
        tabIndex={-1}
        className={`rail ${isDrawerOpen ? "is-open" : ""}`}
        aria-label="Main sidebar"
      >
        <div className="rail__top">
          <div className="rail__brand">
            <span className="rail__monogram" aria-hidden="true">
              <span>N</span>
              <span>L</span>
            </span>
            <div className="rail__brand-copy">
              <h2>Notion Lite</h2>
              <p>Paper desk</p>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={() => setIsDrawerOpen(false)}
            className="rail__close"
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        <div className="rail__ticker" aria-hidden="true">
          <span>Private papers</span>
          <i />
          <span>Kept close</span>
        </div>

        <nav className="rail__nav" aria-label="Primary navigation">
          <p className="rail__label">The drawers</p>
          <ul className="rail__list">
            {menuItems.map(({ id, label, hint, icon }, index) => {
              const Icon = icon;

              return (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => handleNavigate(id)}
                    className={`rail__link ${activePage === id ? "is-active" : ""}`}
                    aria-current={activePage === id ? "page" : undefined}
                  >
                    <span className="rail__link-number" aria-hidden="true">
                      0{index + 1}
                    </span>
                    <span className="rail__link-icon" aria-hidden="true">
                      <Icon size={18} />
                    </span>
                    <span className="rail__link-copy">
                      <strong>{label}</strong>
                      <small>{hint}</small>
                    </span>
                    <ArrowUpRight
                      className="rail__link-arrow"
                      size={16}
                      aria-hidden="true"
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <blockquote
          className="rail__motto"
          aria-live="polite"
          aria-busy={quoteStatus === "loading"}
        >
          <span className="rail__motto-mark" aria-hidden="true">
            "
          </span>
          {quoteStatus === "loading" ? (
            <>
              <p>Fetching a fresh thought...</p>
              <cite>- the desk</cite>
            </>
          ) : (
            <>
              <p>{quote}</p>
              <cite>- {author}</cite>
            </>
          )}
        </blockquote>

        <div className="rail__bottom">
          <section className="rail__block" aria-labelledby="backup-heading">
            <div className="rail__block-head">
              <span id="backup-heading" className="rail__label">
                Backup
              </span>
              <span className="rail__badge">JSON</span>
            </div>

            <div className="rail__backup">
              <button
                type="button"
                onClick={onExport}
                className="rail__tool"
              >
                <span className="rail__tool-icon" aria-hidden="true">
                  <Download size={15} />
                </span>
                <span className="rail__tool-copy">
                  <strong>Export</strong>
                  <small>Save a copy</small>
                </span>
              </button>

              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="rail__tool"
              >
                <span className="rail__tool-icon" aria-hidden="true">
                  <Upload size={15} />
                </span>
                <span className="rail__tool-copy">
                  <strong>Import</strong>
                  <small>Restore a copy</small>
                </span>
              </button>
            </div>

            <input
              ref={fileRef}
              type="file"
              accept="application/json,.json"
              className="sr-only"
              onChange={(e) => {
                const file = e.target.files?.[0];
                e.target.value = "";
                if (file) onImport(file);
              }}
            />
          </section>

          <section className="rail__appearance">
            <div className="rail__appearance-copy">
              <span className="rail__label">Appearance</span>
              <strong>{isLightMode ? "Day desk" : "Night desk"}</strong>
            </div>
            <ToggleMode
              isLightMode={isLightMode}
              setIsLightMode={setIsLightMode}
            />
          </section>

          <p className="rail__foot">
            No account. Your notes stay on this device.
          </p>
        </div>
      </aside>
    </>
  );
};
