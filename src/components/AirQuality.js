import React from "react";

function AirQuality({ weather }) {

  // Random AQI Demo Value
  // Later you can connect real AQI API

  const aqi = Math.floor(Math.random() * 200) + 1;

  let quality = "";
  let color = "";

  if (aqi <= 50) {

    quality = "Good";
    color = "#4CAF50";

  } else if (aqi <= 100) {

    quality = "Moderate";
    color = "#FFC107";

  } else if (aqi <= 150) {

    quality = "Unhealthy";
    color = "#FF9800";

  } else {

    quality = "Hazardous";
    color = "#F44336";

  }

  return (

    <div className="air-quality-card">

      <h3>🌫 Air Quality</h3>

      <div
        className="aqi-circle"
        style={{ background: color }}
      >
        {aqi}
      </div>

      <h4>{quality}</h4>

      <p>
        Air quality in {weather.name}
      </p>

    </div>

  );

}

export default AirQuality;