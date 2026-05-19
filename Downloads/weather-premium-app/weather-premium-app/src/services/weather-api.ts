import { WeatherResponse } from "../types/weather";

const geocode = async (city: string) => {
  const res = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
  );
  const data = await res.json();
  return data.results?.[0];
};

export const fetchWeather = async (city: string): Promise<WeatherResponse> => {
  const location = await geocode(city);

  if (!location) {
    throw new Error("Location not found");
  }

  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current_weather=true&hourly=temperature_2m&daily=temperature_2m_max,temperature_2m_min&timezone=auto`
  );

  return response.json();
};