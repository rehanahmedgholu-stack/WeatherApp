import React from "react";

function SearchBar({ city, setCity, handleSearch }) {

  const handleKeyPress = (e) => {

    if (e.key === "Enter") {

      handleSearch();

    }

  };

  return (

    <div className="search">

      <input
        type="text"
        placeholder="Search city..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        onKeyDown={handleKeyPress}
      />

      <button onClick={handleSearch}>
        🔍
      </button>

    </div>

  );

}

export default SearchBar;