import { motion } from "framer-motion";
import { WeatherResponse } from "../../../types/weather";

export const CurrentWeather = ({ data }: { data: WeatherResponse }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    className="glass rounded-3xl p-6"
  >
    <p className="text-sm text-white/60">Current Weather</p>
    <h1 className="mt-3 text-6xl font-semibold text-white">
      {Math.round(data.current_weather.temperature)}°
    </h1>
    <div className="mt-4 flex gap-8 text-sm text-white/70">
      <div>Wind {data.current_weather.windspeed} km/h</div>
      <div>{new Date(data.current_weather.time).toLocaleTimeString()}</div>
    </div>
  </motion.div>
);