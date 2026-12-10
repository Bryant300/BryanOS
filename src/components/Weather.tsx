import { useEffect, useState } from "react";

interface WeatherResponse {
  current?: {
    temperature_2m?: number;
    weather_code?: number;
  };
}

function weatherIcon(code: number) {
  if (code === 0) return "☀️";
  if (code <= 3) return "⛅";
  if (code <= 48) return "🌫️";
  if (code <= 67) return "🌦️";
  if (code <= 77) return "❄️";
  if (code <= 82) return "🌧️";
  if (code <= 99) return "⛈️";
  return "🌡️";
}

function Weather() {
  const [weather, setWeather] = useState<{
    temperature: number;
    code: number;
  } | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadWeather() {
      try {
        const response = await fetch(
          "https://api.open-meteo.com/v1/forecast?latitude=50.8503&longitude=4.3517&current=temperature_2m,weather_code&timezone=Europe%2FBrussels",
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error(`Erreur météo : ${response.status}`);
        }

        const data = (await response.json()) as WeatherResponse;
        const temperature = data.current?.temperature_2m;
        const code = data.current?.weather_code;

        if (typeof temperature !== "number" || typeof code !== "number") {
          throw new Error("Réponse météo invalide");
        }

        setWeather({ temperature, code });
        setError(false);
      } catch (requestError) {
        if (
          requestError instanceof DOMException &&
          requestError.name === "AbortError"
        ) {
          return;
        }

        setError(true);
      }
    }

    void loadWeather();
    return () => controller.abort();
  }, []);

  if (error) {
    return (
      <span className="taskbar__weather" title="Météo indisponible">
        Météo —
      </span>
    );
  }

  if (!weather) {
    return (
      <span className="taskbar__weather" aria-live="polite">
        Météo ...
      </span>
    );
  }

  return (
    <span
      className="taskbar__weather"
      title="Météo actuelle à Bruxelles"
      aria-label={`${weatherIcon(weather.code)} ${Math.round(weather.temperature)} degrés à Bruxelles`}
    >
      {weatherIcon(weather.code)} {Math.round(weather.temperature)}°C
    </span>
  );
}

export default Weather;
