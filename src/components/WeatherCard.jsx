import React from "react";

// Use both condition and temperature for weather icon!
const getWeatherIcon = (weather) => {
  const cond =
    [
      weather?.condition,
      weather?.temperature
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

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

const WeatherCard = ({ weather }) => {
  if (!weather) return <h2 className="text-center text-white">No Data Available</h2>;
  const icon = getWeatherIcon(weather);

  return (
    <div className="bg-gray-900 p-6 rounded-xl text-white text-center w-96">
      <img
        src={icon}
        alt="Weather Icon"
        className="mx-auto mb-4 w-24 h-24 object-contain rounded-lg"
      />
      <h2 className="text-2xl font-bold">{weather.location}</h2>
      {/* Show weather description as "Partly cloudy" */}
      <h3 className="text-lg capitalize">
        {weather.condition} {weather.temperature}
      </h3>
      <p className="text-xl">🌡️ {weather.wind}</p>
      <p>💧 Humidity: {weather.humidity}</p>
    </div>
  );
};

export default WeatherCard;
