import React from "react";

function Navbar({ darkMode, setDarkMode, setPage }) {

  return (

    <div className="navbar">

      <h2 className="logo">🌦 SkyCast</h2>

      <ul className="nav-links">

        <li onClick={() => setPage("weather")}>Home</li>
        <li onClick={() => setPage("forecast")}>Forecast</li>
        <li onClick={() => setPage("air")}>Air Quality</li>

      </ul>

      <button
        className="theme-btn"
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? "☀️" : "🌙"}
      </button>

    </div>

  );

}

export default Navbar;