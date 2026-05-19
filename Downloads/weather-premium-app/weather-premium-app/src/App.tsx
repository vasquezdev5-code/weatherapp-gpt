import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useWeather } from "./hooks/useWeather";
import { Background } from "./components/layout/background";
import { Button } from "./components/ui/button";
import { SearchBar } from "./features/weather/components/search-bar";
import { CurrentWeather } from "./features/weather/components/current-weather";
import { ForecastCard } from "./features/weather/components/forecast-card";
import { HourlyForecast } from "./features/weather/components/hourly-forecast";
import { Skeleton } from "./features/weather/components/skeleton";

export default function App() {
  const [city, setCity] = useState("Bogotá");
  const [dark, setDark] = useState(true);

  const { data, isLoading, error } = useWeather(city);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  useEffect(() => {
    navigator.geolocation?.getCurrentPosition(async ({ coords }) => {
      const res = await fetch(
        `https://geocoding-api.open-meteo.com/v1/reverse?latitude=${coords.latitude}&longitude=${coords.longitude}`
      );
      const json = await res.json();
      if (json.results?.[0]?.name) {
        setCity(json.results[0].name);
      }
    });
  }, []);

  return (
    <main className="min-h-screen bg-[#060816] text-white">
      <Background />

      <div className="relative mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 md:px-8">
        <header className="flex items-center justify-between">
          <div>
            <p className="text-sm text-white/50">Weather</p>
            <h1 className="text-2xl font-semibold">Premium Forecast</h1>
          </div>

          <Button onClick={() => setDark((v) => !v)}>
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </Button>
        </header>

        <SearchBar onSearch={setCity} />

        {isLoading && <Skeleton />}

        {error && (
          <div className="glass rounded-3xl p-8 text-center text-red-300">
            Unable to load weather data.
          </div>
        )}

        {!isLoading && !data && (
          <div className="glass rounded-3xl p-8 text-center text-white/50">
            Search for a city to begin.
          </div>
        )}

        {data && (
          <div className="space-y-6">
            <CurrentWeather data={data} />
            <ForecastCard data={data} />
            <HourlyForecast data={data} />
          </div>
        )}
      </div>
    </main>
  );
}