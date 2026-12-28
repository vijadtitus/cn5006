import { useState, useEffect } from "react";

// The emoji and message for each kind of weather
const weatherDetails = {
  Sunny: { emoji: "☀️", mood: "Feeling bright", colour: "#ffe9a8" },
  Rainy: { emoji: "🌧️", mood: "Staying in", colour: "#cfe3f7" },
  Cloudy: { emoji: "☁️", mood: "Taking it slow", colour: "#e3e6ea" },
};

// Week 8 portfolio: one weather card with its own click counter
function WeatherMoodWidget({ weather }) {
  const [details, setDetails] = useState(weatherDetails.Sunny);
  const [count, setCount] = useState(0);

  // Runs after the first render, and again whenever the weather prop changes
  useEffect(() => {
    setDetails(weatherDetails[weather] || weatherDetails.Sunny);
  }, [weather]);

  const handleClick = () => {
    setCount((prevCount) => prevCount + 1);
  };

  const cardStyle = {
    display: "inline-block",
    width: "180px",
    margin: "0.5rem",
    padding: "1rem",
    borderRadius: "12px",
    background: details.colour,
    color: "#222",
  };

  return (
    <div style={cardStyle}>
      <h2>{weather}</h2>
      <div role="img" aria-label={weather} style={{ fontSize: "3rem" }}>
        {details.emoji}
      </div>
      <p>{details.mood}</p>
      <button type="button" onClick={handleClick}>
        That's my mood ({count})
      </button>
    </div>
  );
}

export default WeatherMoodWidget;
