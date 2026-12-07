import logo from "../assets/bryanos-logo.png";
import Clock from "./Clock";
interface TaskbarProps {
  windows: { id: string; label: string }[];
  activeFolder: string | null;
  onSelect: (id: string) => void;
}
export function Taskbar({ windows, activeFolder, onSelect }: TaskbarProps) {
  return (
    <footer className="taskbar">
      <button className="taskbar__start" type="button" disabled>
        <img className="taskbar__logo" src={logo} alt="" />
        <span>Démarrer</span>
      </button>

      <div className="taskbar__windows">
        {windows.map((window) => (
          <button
            key={window.id}
            className={`taskbar__window ${activeFolder === window.id ? "taskbar__window--active" : ""}`}
            type="button"
            aria-pressed={activeFolder === window.id}
            onClick={() => onSelect(window.id)}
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
