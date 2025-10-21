import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Cloud,
  CloudRain,
  Sun,
  Wind,
  Droplets,
  Eye,
  Gauge,
} from "lucide-react";

export default function WeatherApp() {
  const [city, setCity] = useState("Mumbai");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searchInput, setSearchInput] = useState("");

  const fetchWeather = async (cityName) => {
    setLoading(true);
    setError("");
    try {
      const { data } = await axios.get(
        `http://localhost:5000/api/weather/${cityName}`
      );
      setWeather(data);
      setCity(cityName);
      setSearchInput("");
      // eslint-disable-next-line no-unused-vars
    } catch (err) {
      setError("City not found. Try another city.");
      setCity("");
      setWeather(null);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchWeather(city);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearch = () => {
    if (searchInput.trim()) fetchWeather(searchInput.trim());
  };

  const getWeatherIcon = (iconType) => {
    switch (iconType) {
      case "rain":
        return <CloudRain className="w-16 h-16 text-blue-400" />;
      case "cloud":
        return <Cloud className="w-16 h-16 text-gray-400" />;
      case "sun":
        return <Sun className="w-16 h-16 text-yellow-400" />;
      default:
        return <Cloud className="w-16 h-16 text-gray-400" />;
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-400 via-blue-500 to-purple-600 p-6">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Weather App</h1>
          <p className="text-blue-100">Get current weather information</p>
        </div>

        <div className="mb-8">
          <div className="flex gap-2">
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              placeholder="Search city..."
              className="flex-1 px-4 py-3 rounded-lg bg-white/90 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button
              onClick={handleSearch}
              className="px-6 py-3 cursor-pointer bg-white text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition"
              disabled={loading}
            >
              {loading ? "Loading..." : "Search"}
            </button>
          </div>
        </div>

        {error && (
          <div className="bg-red-500/80 text-white p-4 rounded-lg mb-6">
            {error}
          </div>
        )}

        {weather && (
          <div className="bg-white/20 backdrop-blur-lg rounded-2xl p-8 text-white shadow-2xl">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-4">{city}</h2>
              <div className="flex justify-center mb-4">
                {getWeatherIcon(weather.icon)}
              </div>
              <div className="text-6xl font-bold mb-2">{weather.temp}°C</div>
              <p className="text-xl text-blue-100 mb-2">{weather.condition}</p>
              <p className="text-sm text-blue-200">
                Feels like {weather.feelsLike}°C
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-white/10 rounded-lg p-4">
                <div className="flex items-center gap-3 mb-2">
                  <Droplets className="w-5 h-5" />
                  <span className="text-sm text-blue-100">Humidity</span>
                </div>
                <p className="text-2xl font-semibold">{weather.humidity}%</p>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <div className="flex items-center gap-3 mb-2">
                  <Wind className="w-5 h-5" />
                  <span className="text-sm text-blue-100">Wind Speed</span>
                </div>
                <p className="text-2xl font-semibold">
                  {weather.windSpeed} km/h
                </p>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <div className="flex items-center gap-3 mb-2">
                  <Eye className="w-5 h-5" />
                  <span className="text-sm text-blue-100">Visibility</span>
                </div>
                <p className="text-2xl font-semibold">
                  {weather.visibility} km
                </p>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <div className="flex items-center gap-3 mb-2">
                  <Gauge className="w-5 h-5" />
                  <span className="text-sm text-blue-100">Pressure</span>
                </div>
                <p className="text-2xl font-semibold">{weather.pressure} mb</p>
              </div>
            </div>

            <div className="border-t border-white/20 pt-6">
              <p className="text-sm text-blue-100 mb-3">Quick access:</p>
              <div className="grid grid-cols-4 gap-2">
                {["Mumbai", "London", "New York", "Tokyo"].map((cityName) => (
                  <button
                    key={cityName}
                    onClick={() => fetchWeather(cityName)}
                    className={`py-2 px-3 rounded-lg text-sm cursor-pointer font-medium transition ${
                      city === cityName
                        ? "bg-white text-blue-600"
                        : "bg-white/20 hover:bg-white/30"
                    }`}
                  >
                    {cityName}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
