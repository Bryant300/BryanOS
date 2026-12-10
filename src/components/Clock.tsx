import { useEffect, useState } from "react";

function Clock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, []);

  const time = now.toLocaleTimeString("fr-BE", {
    hour: "2-digit",
    minute: "2-digit",
  });
  const date = now.toLocaleDateString("fr-BE", {
    weekday: "short",
    day: "2-digit",
    month: "2-digit",
  });

  return (
    <time
      className="taskbar__clock"
      dateTime={now.toISOString()}
      title={now.toLocaleDateString("fr-BE", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      })}
    >
      <span className="taskbar__clock-date">{date}</span>
      <span className="taskbar__clock-time">{time}</span>
    </time>
  );
}

export default Clock;
