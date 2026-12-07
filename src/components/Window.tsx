import type { ReactNode } from "react";
interface WindowProps {
  id: string;
  title: string;
  onClose: () => void;
  children: ReactNode;
  offset?: number;
  isActive: boolean;
  onFocus: () => void;
}

function Window({
  id,
  title,
  onClose,
  children,
  offset = 0,
  isActive,
  onFocus,
}: WindowProps) {
  return (
    <section
      className={`window ${isActive ? "window--active" : ""}`}
      aria-labelledby={`${id}-title`}
      onPointerDown={onFocus}
      onFocus={onFocus}
      style={{
        top: `calc(30% + ${offset}px)`,
        left: `calc(30% + ${offset}px)`,
        zIndex: isActive ? 2 : 1,
      }}
    >
      <header className="window__titlebar">
        <h2 id={`${id}-title`}>{title}</h2>

        <button type="button" aria-label={`Fermer ${title}`} onClick={onClose}>
          X
        </button>
      </header>
      <div className="window__content">{children}</div>
    </section>
  );
}
export default Window;
