export interface CurrentWeather {
  temperature: number;
  windspeed: number;
  weathercode: number;
  time: string;
}

export interface DailyForecast {
  time: string[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
}

export interface HourlyForecast {
  time: string[];
  temperature_2m: number[];
}

export interface WeatherResponse {
  current_weather: CurrentWeather;
  daily: DailyForecast;
  hourly: HourlyForecast;
}