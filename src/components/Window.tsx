import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
  type PointerEvent as ReactPointerEvent,
} from "react";

const TASKBAR_HEIGHT = 48;

function boundedPosition(element: HTMLElement, left: number, top: number) {
  const maxLeft = Math.max(0, window.innerWidth - element.offsetWidth);
  const maxTop = Math.max(
    0,
    window.innerHeight - TASKBAR_HEIGHT - element.offsetHeight,
  );

  return {
    x: Math.min(maxLeft, Math.max(0, left)),
    y: Math.min(maxTop, Math.max(0, top)),
  };
}

interface WindowProps {
  id: string;
  title: string;
  content: ReactNode;
  onClose: () => void;
  onMinimize: () => void;
  offset?: number;
  isActive: boolean;
  isMinimized: boolean;
  focusRequestVersion: number;
  onFocus: () => void;
}

function Window({
  id,
  title,
  content,
  onClose,
  onMinimize,
  offset = 0,
  isActive,
  isMinimized,
  focusRequestVersion,
  onFocus,
}: WindowProps) {
  const windowRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const dragRef = useRef<{
    pointerX: number;
    pointerY: number;
    left: number;
    top: number;
    maxLeft: number;
    maxTop: number;
  } | null>(null);
  const [position, setPosition] = useState<{ x: number; y: number } | null>(
    null,
  );
  const [isMaximized, setIsMaximized] = useState(false);

  useLayoutEffect(() => {
    const windowElement = windowRef.current;
    if (!windowElement) return;

    const bounds = windowElement.getBoundingClientRect();
    setPosition(boundedPosition(windowElement, bounds.left, bounds.top));
  }, []);

  useEffect(() => {
    if (focusRequestVersion > 0) {
      titleRef.current?.focus();
    }
  }, [focusRequestVersion]);

  useEffect(() => {
    if (isMinimized || isMaximized) return;

    const keepWindowInBounds = () => {
      const windowElement = windowRef.current;
      if (!windowElement) return;

      const bounds = windowElement.getBoundingClientRect();
      setPosition((previous) =>
        boundedPosition(
          windowElement,
          previous?.x ?? bounds.left,
          previous?.y ?? bounds.top,
        ),
      );
    };

    keepWindowInBounds();
    window.addEventListener("resize", keepWindowInBounds);
    return () => window.removeEventListener("resize", keepWindowInBounds);
  }, [isMinimized, isMaximized]);

  const handleDragStart = (event: React.PointerEvent<HTMLElement>) => {
    if (
      event.button !== 0 ||
      event.pointerType === "touch" ||
      (event.target as HTMLElement).closest("button")
    ) {
      return;
    }

    const windowElement = windowRef.current;
    if (!windowElement) return;

    const bounds = windowElement.getBoundingClientRect();
    const maxLeft = Math.max(0, window.innerWidth - windowElement.offsetWidth);
    const maxTop = Math.max(
      0,
      window.innerHeight - TASKBAR_HEIGHT - windowElement.offsetHeight,
    );
    dragRef.current = {
      pointerX: event.clientX,
      pointerY: event.clientY,
      left: bounds.left,
      top: bounds.top,
      maxLeft,
      maxTop,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handleDragMove = (event: ReactPointerEvent<HTMLElement>) => {
    const drag = dragRef.current;
    if (!drag) return;

    setPosition({
      x: Math.min(
        drag.maxLeft,
        Math.max(0, drag.left + event.clientX - drag.pointerX),
      ),
      y: Math.min(
        drag.maxTop,
        Math.max(0, drag.top + event.clientY - drag.pointerY),
      ),
    });
  };

  const handleDragEnd = (event: ReactPointerEvent<HTMLElement>) => {
    dragRef.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  return (
    <section
      ref={windowRef}
      className={`window ${isActive ? "window--active" : ""} ${isMaximized ? "window--maximized" : ""}`}
      aria-labelledby={`${id}-title`}
      onPointerDown={onFocus}
      onFocus={onFocus}
      hidden={isMinimized}
      style={{
        top: position ? `${position.y}px` : `calc(30% + ${offset}px)`,
        left: position ? `${position.x}px` : `calc(30% + ${offset}px)`,
        zIndex: isActive ? 2 : 1,
      }}
    >
      <header
        className="window__titlebar"
        onPointerDown={handleDragStart}
        onPointerMove={handleDragMove}
        onPointerUp={handleDragEnd}
        onPointerCancel={handleDragEnd}
      >
        <h2 ref={titleRef} id={`${id}-title`} tabIndex={-1}>
          {title}
        </h2>

        <div className="window__controls">
          <button
            className="window__minimize"
            type="button"
            aria-label={`Réduire ${title}`}
            onClick={onMinimize}
          >
            -
          </button>
          <button
            className="window__maximize"
            type="button"
            aria-label={`${isMaximized ? "Restaurer" : "Agrandir"} ${title}`}
            aria-pressed={isMaximized}
            onClick={() => setIsMaximized((maximized) => !maximized)}
          >
            {isMaximized ? "❐" : "□"}
          </button>
          <button
            className="window__close"
            type="button"
            aria-label={`Fermer ${title}`}
            onClick={onClose}
          >
            X
          </button>
        </div>
      </header>
      <div className="window__content">{content}</div>
    </section>
  );
}
export default Window;
