import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Weather.css";
import { WeatherData, WeatherState } from "../types/Weather";

const Weather: React.FC = () => {
  const [weather, setWeather] = useState<WeatherState>({
    data: null,
    loading: false,
    error: null,
  });
  const [city, setCity] = useState<string>("Moscow");

  const API_KEY = "";
  const API_URL = "https://api.openweathermap.org/data/2.5/weather";

  const fetchWeather = async (cityName: string) => {
    setWeather((prev: any) => ({ ...prev, loading: true, error: null }));

    try {
      const response = await axios.get(API_URL, {
        params: {
          q: cityName,
          appid: API_KEY,
          units: "metric",
          lang: "ru",
        },
      });
      setWeather({
        data: response.data,
        loading: false,
        error: null,
      });
    } catch (error) {
      setWeather({
        data: null,
        loading: false,
        error: "Город не найден, повторите попытку поиска.",
      });
    }
  };

  useEffect(() => {
    fetchWeather(city);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (city.trim()) {
      fetchWeather(city);
    }
  };
  const getWeatherIcon = (iconCode: string) => {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  };

  if (weather.loading) {
    return (
      <div className="weather-container">
        <div className="loading">Загрузка...</div>
      </div>
    );
  }

  return (
    <div className="weather-container">
      <div className="weather-card">
        <h1 className="app-title">App Weather</h1>

        <form onSubmit={handleSubmit} className="serach-form">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter you city"
            className="search-input"
          />
          <button type="submit" className="search-button">
            Search
          </button>
        </form>

        {weather.error && <div className="error-message">{weather.error}</div>}

        {weather.data && (
          <div className="weather-info">
            <div className="location">
              <h2>
                {weather.data.name}, {weather.data.sys.country}
              </h2>
            </div>

            <div className="temperature-section">
              <div className="temperature">
                {Math.round(weather.data.main.temp)}0c
              </div>
              <div className="weather-icon">
                <img
                  src={getWeatherIcon(weather.data.weather[0].icon)}
                  alt={weather.data.weather[0].description}
                />
              </div>
            </div>
            <div className="weather-description">
              {weather.data.weather[0].description}
            </div>

            <div className="details-grid">
              <div className="details-item">
                <span className="detail-label">Ощущается как</span>
                <span className="detail-value">
                  {Math.round(weather.data.main.feels_like)}0c
                </span>
              </div>
              <div className="details-item">
                <span className="detail-label">Влажность</span>
                <span className="detail-value">
                  {Math.round(weather.data.main.humidity)}%
                </span>
              </div>
              <div className="details-item">
                <span className="detail-label">Ветер</span>
                <span className="detail-value">
                  {Math.round(weather.data.wind.speed)}м/с
                </span>
              </div>
              <div className="details-item">
                <span className="detail-label">Давление</span>
                <span className="detail-value">
                  {Math.round(weather.data.main.pressure)}hPa
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Weather;
