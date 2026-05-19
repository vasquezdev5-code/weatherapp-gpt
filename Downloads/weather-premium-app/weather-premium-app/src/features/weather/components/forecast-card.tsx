import { WeatherResponse } from "../../../types/weather";

export const ForecastCard = ({ data }: { data: WeatherResponse }) => (
  <div className="grid grid-cols-2 gap-3 md:grid-cols-7">
    {data.daily.time.map((day, i) => (
      <div key={day} className="glass rounded-2xl p-4 text-center">
        <p className="text-sm text-white/50">
          {new Date(day).toLocaleDateString("en", { weekday: "short" })}
        </p>
        <div className="mt-4 text-white">
          <p className="text-xl font-medium">
            {Math.round(data.daily.temperature_2m_max[i])}°
          </p>
          <p className="text-sm text-white/50">
            {Math.round(data.daily.temperature_2m_min[i])}°
          </p>
        </div>
      </div>
    ))}
  </div>
);