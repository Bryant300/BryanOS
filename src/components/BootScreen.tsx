import { useEffect, useRef } from "react";
import type { ThemeName } from "../themes";
import { iconForTheme } from "../themeIcons";

interface BootScreenProps {
  theme: ThemeName;
  soundEnabled: boolean;
  onComplete: () => void;
  onSoundToggle: () => void;
}

const bootCopy: Record<
  ThemeName,
  { brand: string; title: string; label: string }
> = {
  bryan: {
    brand: "BryanOS 1.0",
    title: "Starting BryanOS…",
    label: "Démarrage de BryanOS",
  },
  lumina: {
    brand: "Lumina OS",
    title: "Starting Lumina OS…",
    label: "Démarrage de Lumina OS",
  },
  retrodos: {
    brand: "BryanDOS v1.0",
    title: "Loading...",
    label: "Démarrage de BryanDOS",
  },
  nightmare: {
    brand: "Nightmare OS",
    title: "INITIALIZING...",
    label: "Démarrage de Nightmare OS",
  },
};

function BootScreen({
  theme,
  soundEnabled,
  onComplete,
  onSoundToggle,
}: BootScreenProps) {
  const skipButtonRef = useRef<HTMLButtonElement>(null);
  const copy = bootCopy[theme];

  useEffect(() => {
    skipButtonRef.current?.focus();

    const timer = window.setTimeout(onComplete, 2400);
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onComplete();
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", handleEscape);
    };
  }, [onComplete]);

  return (
    <section
      className="boot-screen"
      role="dialog"
      aria-modal="true"
      aria-label={copy.label}
    >
      <div className="boot-screen__content">
        <img
          className="boot-screen__logo"
          src={iconForTheme("os-logo", theme)}
          alt=""
          aria-hidden="true"
        />
        <p className="boot-screen__eyebrow">{copy.brand}</p>
        <h1>{copy.title}</h1>
        <div className="boot-screen__progress" aria-hidden="true">
          <span />
        </div>
        <div className="boot-screen__actions">
          <button
            className="boot-screen__sound"
            type="button"
            aria-pressed={soundEnabled}
            onClick={onSoundToggle}
          >
            {soundEnabled ? "Désactiver le son" : "Activer le son"}
          </button>
          <button
            ref={skipButtonRef}
            className="boot-screen__skip"
            type="button"
            onClick={onComplete}
          >
            Passer
          </button>
        </div>
      </div>
    </section>
  );
}

export default BootScreen;
