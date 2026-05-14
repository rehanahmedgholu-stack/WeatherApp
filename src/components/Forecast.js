import React from "react";

function Forecast() {

  const mockForecast = [
    { day: "Mon", temp: 32, condition: "Sunny ☀️" },
    { day: "Tue", temp: 28, condition: "Cloudy ☁️" },
    { day: "Wed", temp: 30, condition: "Rain 🌧" },
    { day: "Thu", temp: 27, condition: "Storm ⛈" },
    { day: "Fri", temp: 33, condition: "Hot 🔥" }
  ];

  return (

    <div className="forecast">

      <h3>📅 5-Day Forecast</h3>

      {mockForecast.map((item, index) => (

        <div key={index} className="forecast-card">

          <h4>{item.day}</h4>
          <p>{item.condition}</p>
          <h2>{item.temp}°C</h2>

        </div>

      ))}

    </div>

  );

}

export default Forecast;