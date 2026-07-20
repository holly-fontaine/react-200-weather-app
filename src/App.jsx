import { useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherDisplay from "./components/WeatherDisplay";
import useWeather from "./hooks/useWeather";

function App() {
  const [city, setCity] = useState("");
  const { fetchWeather } = useWeather();

  const handleSearch = () => {
    if (city.trim()) {
      fetchWeather(city);
      setCity("");
    }
  };
  return (
    <div
      className="min-h-screen"
      style={{
        backgroundImage: "url(satellite.png)",
        backgroundSize: "cover",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="max-w-2xl mx-auto p-6">
        <h1 className="text-4xl font-bold text-center text-white mb-8">
          Weather App
        </h1>
        <SearchBar city={city} onCityChange={setCity} onSearch={handleSearch} />
        <WeatherDisplay />
      </div>
    </div>
  );
}

export default App;
