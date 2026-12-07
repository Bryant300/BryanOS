interface DesktopIconProps {
  icon: string;
  label: string;
  onOpen: () => void;
}

function DesktopIcon({ icon, label, onOpen }: DesktopIconProps) {
  return (
    <button
      className="desktop-icon"
      type="button"
      onDoubleClick={onOpen}
      onKeyDown={(event) => {
        if (event.key === "Enter") {
          onOpen();
        }
      }}
    >
      <span className="desktop-icon__image" aria-hidden="true">
        {icon}
      </span>
      <span>{label}</span>
    </button>
  );
}
export default DesktopIcon;
