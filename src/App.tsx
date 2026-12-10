import { useEffect, useState } from "react";
import Desktop from "./components/Desktop";
import BootScreen from "./components/BootScreen";
import { BrowserRouter } from "react-router";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { isThemeName, type ThemeName } from "./themes";
import { playStartupSound } from "./sound";

function getInitialTheme(): ThemeName {
  const savedTheme = localStorage.getItem("bryanos-theme");
  return isThemeName(savedTheme) ? savedTheme : "bryan";
}

function getInitialSoundPreference() {
  return localStorage.getItem("bryanos-sound") === "on";
}

function getInitialCursorPreference() {
  return localStorage.getItem("bryanos-cursor") === "on";
}

function App() {
  const [isBooting, setIsBooting] = useState(true);
  const [theme, setTheme] = useState<ThemeName>(getInitialTheme);
  const [soundEnabled, setSoundEnabled] = useState(getInitialSoundPreference);
  const [cursorEnabled, setCursorEnabled] = useState(
    getInitialCursorPreference,
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("bryanos-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.dataset.cursor = cursorEnabled ? "retro" : "default";
    localStorage.setItem("bryanos-cursor", cursorEnabled ? "on" : "off");
  }, [cursorEnabled]);

  function toggleSound() {
    const nextValue = !soundEnabled;

    setSoundEnabled(nextValue);
    localStorage.setItem("bryanos-sound", nextValue ? "on" : "off");

    if (nextValue) {
      playStartupSound();
    }
  }

  function toggleCursor() {
    setCursorEnabled((enabled) => !enabled);
  }

  return (
    <BrowserRouter>
      {isBooting ? (
        <BootScreen
          theme={theme}
          soundEnabled={soundEnabled}
          onComplete={() => setIsBooting(false)}
          onSoundToggle={toggleSound}
        />
      ) : (
        <Desktop
          theme={theme}
          soundEnabled={soundEnabled}
          cursorEnabled={cursorEnabled}
          onThemeChange={setTheme}
          onSoundToggle={toggleSound}
          onCursorToggle={toggleCursor}
        />
      )}
      <Analytics />
      <SpeedInsights />
    </BrowserRouter>
  );
}

export default App;
