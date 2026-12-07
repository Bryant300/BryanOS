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

  return (
    <time
      className="taskbar__clock"
      dateTime={now.toISOString()}
      title={now.toLocaleDateString("fr-BE")}
    >
      {time}
    </time>
  );
}

export default Clock;
