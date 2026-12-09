interface DesktopIconProps {
  icon: string;
  label: string;
  onOpen: () => void;
  buttonRef: (element: HTMLButtonElement | null) => void;
  isActive: boolean;
}

function DesktopIcon({
  icon,
  label,
  onOpen,
  buttonRef,
  isActive,
}: DesktopIconProps) {
  return (
    <button
      ref={buttonRef}
      className={`desktop-icon ${isActive ? "desktop-icon--active" : ""}`}
      type="button"
      aria-pressed={isActive}
      onClick={onOpen}
    >
      <img
        className="desktop-icon__image"
        src={icon}
        alt=""
        aria-hidden="true"
      />
      <span>{label}</span>
    </button>
  );
}
export default DesktopIcon;
