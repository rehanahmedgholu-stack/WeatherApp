import React from "react";

function WeatherCard({ weather }) {

  return (

    <div className="weather-info">

      <h2>{weather.name}</h2>

      <img
        src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
        alt="weather"
      />

      <h1>{Math.round(weather.main.temp)}°C</h1>

      <h3>{weather.weather[0].main}</h3>

      {/* Details Row 1 */}
      <div className="details">

        <div className="card">

          <h4>💧 Humidity</h4>

          <p>{weather.main.humidity}%</p>

        </div>

        <div className="card">

          <h4>💨 Wind</h4>

          <p>{weather.wind.speed} km/h</p>

        </div>

      </div>

      {/* Details Row 2 */}
      <div className="details">

        <div className="card">

          <h4>🌡 Feels Like</h4>

          <p>{weather.main.feels_like}°C</p>

        </div>

        <div className="card">

          <h4>📊 Pressure</h4>

          <p>{weather.main.pressure}</p>

        </div>

      </div>

      {/* Details Row 3 */}
      <div className="details">

        <div className="card">

          <h4>👀 Visibility</h4>

          <p>{weather.visibility / 1000} km</p>

        </div>

        <div className="card">

          <h4>☁ Clouds</h4>

          <p>{weather.clouds.all}%</p>

        </div>

      </div>

    </div>

  );

}

export default WeatherCard;