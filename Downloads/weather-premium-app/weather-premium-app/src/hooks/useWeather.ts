import { useQuery } from "@tanstack/react-query";
import { fetchWeather } from "../services/weather-api";

export const useWeather = (city: string) =>
  useQuery({
    queryKey: ["weather", city],
    queryFn: () => fetchWeather(city),
    enabled: !!city
  });