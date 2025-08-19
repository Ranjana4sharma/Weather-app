import axios from "axios";

const fetchWeatherData = async (location) => {
  try {
    const response = await axios.get(`https://wttr.in/${location}?format=%C+%t+%w+%h`);  
    // %C - Condition, %t - Temperature, %w - Wind, %h - Humidity
    
    const [condition, temperature, wind, humidity] = response.data.split(" ");

    return {
      condition,
      temperature,
      wind,
      humidity,
      location
    };
  } catch (error) {
    console.error("Error fetching weather data:", error);
    return null;
  }
};

export { fetchWeatherData };
