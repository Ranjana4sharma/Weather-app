import React, { useState } from "react";
import { fetchWeatherData } from "./services/WeatherService";
import WeatherCard from "./components/WeatherCard";

// Use *both* condition and temperature for weather matching!
const getBackgroundImage = (weather) => {
  const cond =
    [
      weather?.condition,
      weather?.temperature,  // Use this as well!
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

  console.log("Combined for background:", cond);

  if (
    cond.includes("rain") ||
    cond.includes("drizzle") ||
    cond.includes("shower") ||
    cond.includes("pour") ||
    cond.includes("patchy")
  ) {
    return "/rain.jpg";
  }
  if (cond.includes("thunder") || cond.includes("storm")) {
    return "/thunder.jpg";
  }
  if (
    cond.includes("sun") ||
    cond.includes("clear") ||
    cond.includes("bright") ||
    cond.includes("shine") ||
    cond.includes("blazing") ||
    cond.includes("sunlight") ||
    cond.includes("sunshine")
  ) {
    return "/sun.jpg";
  }
  if (
    cond.includes("cloud") ||
    cond.includes("overcast") ||
    cond.includes("gloomy") ||
    cond.includes("fog") ||
    cond.includes("mist") ||
    cond.includes("haze")
  ) {
    return "/cloud1.jpg";
  }
  return "/cloud.jpg";
};

function App() {
  const [location, setLocation] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const getWeather = async () => {
    setLoading(true);
    setError(false);
    const data = await fetchWeatherData(location);

    if (data) {
      setWeather(data);
      console.log("Weather object from API:", data); // For debugging
    } else {
      setError(true);
    }
    setLoading(false);
  };

  const bgImage = weather ? getBackgroundImage(weather) : "/cloud.jpg";

  return (
    <div
      className="min-h-screen flex justify-center items-center bg-cover bg-center"
      style={{ backgroundImage: `url('${bgImage}')` }}
    >
      <main className="flex flex-col items-center gap-6 bg-gray-900 bg-opacity-80 p-6 rounded-lg">
        <h1 className="text-3xl font-bold text-white">Weather App (wttr.in)</h1>
        <div className="space-x-2">
          <input
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="py-2 px-4 rounded-md outline-none w-64 text-gray-900"
            type="text"
            placeholder="Enter City Name"
          />
          <button
            onClick={getWeather}
            className="py-2 px-4 rounded-md bg-blue-600 hover:bg-blue-800 text-white"
          >
            Get Weather
          </button>
        </div>
        {loading && <p className="text-white">Loading...</p>}
        {error && <p className="text-red-500">Error fetching data</p>}
        {!loading && !error && weather && <WeatherCard weather={weather} />}
      </main>
    </div>
  );
}

export default App;
