import { useEffect, useRef } from "react";
import Clock from "./Clock";
import { themeOptions, type ThemeName } from "../themes";
import { iconForTheme } from "../themeIcons";
import Weather from "./Weather";
interface TaskbarProps {
  windows: { id: string; label: string }[];
  applications: { id: string; icon: string; label: string }[];
  activeFolder: string | null;
  minimizedFolders: string[];
  focusTaskbarRequest: { id: string; version: number };
  startMenuOpen: boolean;
  theme: ThemeName;
  soundEnabled: boolean;
  cursorEnabled: boolean;
  onToggleStartMenu: () => void;
  onOpenFolder: (id: string) => void;
  onSelectFolder: (id: string) => void;
  onThemeChange: (theme: ThemeName) => void;
  onSoundToggle: () => void;
  onCursorToggle: () => void;
}
export function Taskbar({
  windows,
  applications,
  activeFolder,
  minimizedFolders,
  focusTaskbarRequest,
  startMenuOpen,
  theme,
  soundEnabled,
  cursorEnabled,
  onToggleStartMenu,
  onOpenFolder,
  onSelectFolder,
  onThemeChange,
  onSoundToggle,
  onCursorToggle,
}: TaskbarProps) {
  const taskbarWindowRefs = useRef<Record<string, HTMLButtonElement | null>>(
    {},
  );
  const brandName =
    theme === "lumina"
      ? "Lumina OS"
      : theme === "retrodos"
        ? "BryanDOS 1.0"
        : theme === "nightmare"
          ? "Nightmare OS"
          : "BryanOS 1.0";

  useEffect(() => {
    if (focusTaskbarRequest.id) {
      taskbarWindowRefs.current[focusTaskbarRequest.id]?.focus();
    }
  }, [focusTaskbarRequest]);

  return (
    <footer className="taskbar" onClick={(event) => event.stopPropagation()}>
      <button
        className="taskbar__start"
        type="button"
        aria-expanded={startMenuOpen}
        aria-controls="start-menu"
        onClick={onToggleStartMenu}
      >
        <img
          className="taskbar__logo"
          src={iconForTheme("os-logo", theme)}
          alt=""
        />
      </button>

      {startMenuOpen && (
        <nav className="start-menu" id="start-menu" aria-label="Applications">
          <div className="start-menu__brand">{brandName}</div>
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
          <div className="start-menu__themes" aria-label="Choisir un thème">
            <span className="start-menu__themes-label">Thèmes</span>
            {themeOptions.map((option) => (
              <button
                key={option.id}
                className={`start-menu__theme ${theme === option.id ? "start-menu__theme--active" : ""}`}
                type="button"
                aria-pressed={theme === option.id}
                onClick={() => onThemeChange(option.id)}
              >
                {option.label}
              </button>
            ))}
          </div>
          <button
            className="start-menu__sound"
            type="button"
            aria-pressed={soundEnabled}
            onClick={onSoundToggle}
          >
            Son de démarrage : {soundEnabled ? "activé" : "désactivé"}
          </button>
          <button
            className="start-menu__cursor"
            type="button"
            aria-pressed={cursorEnabled}
            onClick={onCursorToggle}
          >
            Curseur rétro : {cursorEnabled ? "activé" : "désactivé"}
          </button>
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

      <Weather />
      <Clock />
    </footer>
  );
}
export default Taskbar;
