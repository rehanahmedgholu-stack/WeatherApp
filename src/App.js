import React, { useState, useEffect } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import AirQuality from "./components/AirQuality";
import Forecast from "./components/Forecast";

function App() {

  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [page, setPage] = useState("weather");

  const apiKey = "8256dcc69952197d61d44b8d9f868007";

  useEffect(() => {
    fetchWeather("Hyderabad");
  }, []);

  const fetchWeather = async (searchCity) => {

    try {

      setLoading(true);

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${searchCity}&appid=${apiKey}&units=metric`
      );

      const data = await response.json();

      if (data.cod === 200) {
        setWeather(data);
      }

      setLoading(false);

    } catch (error) {
      setLoading(false);
    }

  };

  const handleSearch = () => {
    if (city.trim() !== "") {
      fetchWeather(city);
    }
  };

  return (

    <div className={darkMode ? "app dark" : "app"}>

      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        setPage={setPage}
      />

      <div className="weather-box">

        <SearchBar
          city={city}
          setCity={setCity}
          handleSearch={handleSearch}
        />

        {loading && <p className="loading">Loading...</p>}

        {/* WEATHER PAGE */}
        {page === "weather" && weather && (
          <WeatherCard weather={weather} />
        )}

        {/* AIR QUALITY PAGE */}
        {page === "air" && weather && (
          <AirQuality weather={weather} />
        )}

        {/* FORECAST PAGE */}
        {page === "forecast" && (
          <Forecast />
        )}

      </div>

    </div>

  );
}

export default App;