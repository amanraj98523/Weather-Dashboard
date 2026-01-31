import { useState } from "react";
import WeatherCard from "./components/WeatherCard";
import "./App.css";

const API_KEY = "ccb5fcc6c53e4d29bc1181716263101";

function App() {
  const [location, setLocation] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const getWeather = async () => {
    if (!location) return;

    try {
      const res = await fetch(
        `http://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${location}&aqi=yes`
      );
      const data = await res.json();

      if (data.error) {
        setError("Location not found");
        setWeather(null);
      } else {
        setWeather(data);
        setError("");
      }
    } catch {
      setError("Failed to fetch data");
    }
  };

  return (
    <div className="app">
      <h1>🌦 Weather App</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter city name"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
        <button onClick={getWeather}>Search</button>
      </div>

      {error && <p className="error">{error}</p>}

      {weather && <WeatherCard weather={weather} />}
    </div>
  );
}

export default App;
