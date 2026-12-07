import type { ReactNode } from "react";
interface WindowProps {
  id: string;
  title: string;
  onClose: () => void;
  children: ReactNode;
}

function Window({ id, title, onClose, children }: WindowProps) {
  return (
    <section className="window" aria-labelledby={`${id}-title`}>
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
