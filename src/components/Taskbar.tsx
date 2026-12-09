import { useEffect, useRef } from "react";
import Clock from "./Clock";
interface TaskbarProps {
  windows: { id: string; label: string }[];
  applications: { id: string; icon: string; label: string }[];
  activeFolder: string | null;
  minimizedFolders: string[];
  focusTaskbarRequest: { id: string; version: number };
  startMenuOpen: boolean;
  onToggleStartMenu: () => void;
  onOpenFolder: (id: string) => void;
  onSelectFolder: (id: string) => void;
}
export function Taskbar({
  windows,
  applications,
  activeFolder,
  minimizedFolders,
  focusTaskbarRequest,
  startMenuOpen,
  onToggleStartMenu,
  onOpenFolder,
  onSelectFolder,
}: TaskbarProps) {
  const taskbarWindowRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    if (focusTaskbarRequest.id) {
      taskbarWindowRefs.current[focusTaskbarRequest.id]?.focus();
    }
  }, [focusTaskbarRequest]);

  return (
    <footer className="taskbar">
      <button
        className="taskbar__start"
        type="button"
        aria-expanded={startMenuOpen}
        aria-controls="start-menu"
        onClick={onToggleStartMenu}
      >
        <img className="taskbar__logo" src="/icons/os-logo.svg" alt="" />
        <span>Démarrer</span>
      </button>

      {startMenuOpen && (
        <nav className="start-menu" id="start-menu" aria-label="Applications">
          <div className="start-menu__brand">BryanOS 98</div>
          {applications.map((application) => (
            <button
              key={application.id}
              className="start-menu__app"
              type="button"
              onClick={() => onOpenFolder(application.id)}
            >
              <img
                className="start-menu__icon"
                src={application.icon}
                alt=""
                aria-hidden="true"
              />
              <span>{application.label}</span>
            </button>
          ))}
        </nav>
      )}

      <div className="taskbar__windows">
        {windows.map((window) => (
          <button
            key={window.id}
            ref={(element) => {
              taskbarWindowRefs.current[window.id] = element;
            }}
            className={`taskbar__window ${activeFolder === window.id && !minimizedFolders.includes(window.id) ? "taskbar__window--active" : ""}`}
            type="button"
            aria-pressed={
              activeFolder === window.id &&
              !minimizedFolders.includes(window.id)
            }
            onClick={() => onSelectFolder(window.id)}
          >
            {window.label}
          </button>
        ))}
      </div>

      <Clock />
    </footer>
  );
}
export default Taskbar;
