import { WeatherResponse } from "../../../types/weather";

export const HourlyForecast = ({ data }: { data: WeatherResponse }) => (
  <div className="glass overflow-auto rounded-3xl p-5">
    <div className="flex gap-4">
      {data.hourly.time.slice(0, 12).map((time, i) => (
        <div key={time} className="min-w-[80px] rounded-2xl bg-white/5 p-3">
          <p className="text-xs text-white/50">
            {new Date(time).getHours()}:00
          </p>
          <p className="mt-2 text-xl text-white">
            {Math.round(data.hourly.temperature_2m[i])}°
          </p>
        </div>
      ))}
    </div>
  </div>
);