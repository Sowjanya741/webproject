import React from "react";
import { WiDaySunny, WiCloud, WiRain } from "react-icons/wi";

const WeatherCard = ({ weather }) => {
  const { name, main, weather: details, wind } = weather;
  const type = details[0].main;

  const getIcon = () => {
    switch (type) {
      case "Clouds":
        return <WiCloud size={60} />;
      case "Rain":
        return <WiRain size={60} />;
      case "Clear":
        return <WiDaySunny size={60} />;
      default:
        return <WiDaySunny size={60} />;
    }
  };

  return (
    <div className="weather-card">
      {getIcon()}
      <h2>{name}</h2>
      <p>{details[0].description}</p>
      <h3>{main.temp}°C</h3>
      <p>Humidity: {main.humidity}%</p>
      <p>Wind: {wind.speed} m/s</p>
    </div>
  );
};

export default WeatherCard;
