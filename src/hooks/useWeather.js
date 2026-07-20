import { useContext } from "react";
import WeatherContext from "../Context/WeatherContext";

// const weather_api_url = "/api/search";

const useWeather = () => {
  const context = useContext(WeatherContext);
  const state = context?.state || { loading: false, error: null, data: null };
  const dispatch = context?.dispatch || (() => {});
  const apiKey = import.meta.env.VITE_API_KEY;

  const fetchWeather = async (city) => {
    if (!city || !context) return;

    console.log("Fetching weather for:", city);
    console.log("API Key:", apiKey ? "Set" : "MISSING");

    dispatch({ type: "FETCH_START" });

    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=imperial&appid=${apiKey}`;
      console.log("API URL:", url);
      const response = await fetch(url);
      console.log("Response Status:", response.status);

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error("City not found");
        }
        throw new Error("Failed to fetch weathe data");
      }

      const data = await response.json();
      console.log("Raw API data:", data);

      dispatch({
        type: "FETCH_SUCCESS",
        payload: {
          city: data.name,
          country: data.sys.country,
          temp: Math.round(data.main.temp),
          feelsLike: Math.round(data.main.feels_like),
          description: data.weather[0].description,
          humidity: data.main.humidity,
          windSpeed: Math.round(data.wind.speed),
          uvIndex: data.clouds?.all || "N/A",
          icon: data.weather[0].icon,
        },
      });
    } catch (error) {
      console.log("Error:", error.message);
      dispatch({
        type: "FETCH_ERROR",
        payload: error.message,
      });
    }
  };

  return { ...state, fetchWeather };
};

export default useWeather;
