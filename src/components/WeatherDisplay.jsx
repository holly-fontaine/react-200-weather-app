import React from "react";
import useWeather from "../hooks/useWeather";

const WeatherDisplay = () => {
  const { data, loading, error } = useWeather();

  if (loading) {
    return (
      <div className="flex justify-center items-center p-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 bg-red-500/40 border-1-4 border-red-500 rounded-lg backdrop-blur">
        <p className="text-white font-semibold">Error: {error}</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="p-12 text-center text-gray-300">
        <p className="text-lg">
          Please search for a city to display weather data.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-8">
      <div className="bg-black/50 text-white rounded-lg p-8 mb-2 backdrop-blur border border-gray-600">
        <h2 className="text-3xl font-bold mb-2">
          {data.city}, {data.country}
        </h2>
        <div className="flex items-center gap-4">
          <div className="text-6xl font-bold">{data.temp}°F</div>
          <div>
            <p className="text-2xl capitalize">{data.description}</p>
            <p className="text-gray-300">Feels like {data.feelsLike}°F</p>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gray-700/40 rounded-lg p-6 border border-gray-600 backdrop-blur">
          <p className="text-sm font-semibold text-gray-300 mb-2">Humidity</p>
          <p className="text-3xl font-bold text-white">{data.humidity}%</p>
        </div>
        <div className="bg-gray-700/40 rounded-lg p-6 border border-gray-600 backdrop-blur">
          <p className="text-sm font-semibold text-gray-300 mb-2">Wind Speed</p>
          <p className="text-3xl font-bold text-white">{data.windSpeed} mph</p>
        </div>
        <div className="bg-gray-700/40 rounded-lg p-6 border border-gray-600 backdrop-blur">
          <p className="text-sm font-semibold text-gray-300 mb-2">Feels Like</p>
          <p className="text-3xl font-bold text-white">{data.feelsLike}°F</p>
        </div>
        <div className="bg-gray-700/40 rounded-lg p-6 border border-gray-600 backdrop-blur">
          <p className="text-sm font-semibold text-white">Cloud Coverage</p>
          <p className="text-3xl font-bold text-white">{data.uvIndex}%</p>
        </div>
      </div>
    </div>
  );
};

export default WeatherDisplay;
