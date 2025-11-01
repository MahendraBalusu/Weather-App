import React, { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [city, setCity] = useState("Dallas, Texas, United States");
  const [weather, setWeather] = useState(null);
  const [loadingWeather, setLoadingWeather] = useState(false);
  const [error, setError] = useState(null);

  // Always display Fahrenheit
  const cToF = (c) => Math.round((c * 9) / 5 + 32);
  const formatTemp = (c) => `${cToF(c)}°F`;

  useEffect(() => {
    // fetch initial weather for default city
    fetchWeather(city);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchWeather = async (cityQuery) => {
    const query = cityQuery || city;
    setLoadingWeather(true);
    setError(null);
    try {
      // Geocode the city name using Open-Meteo Geocoding API
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
          query
        )}&count=1&language=en&format=json`
      );
      const geoData = await geoRes.json();
      if (!geoData || !geoData.results || geoData.results.length === 0) {
        // fallback to Nominatim (OpenStreetMap) if Open-Meteo geocoding fails
        try {
          const nomRes = await fetch(
            `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
              query
            )}&format=json&limit=1`
          );
          const nomData = await nomRes.json();
          if (!nomData || nomData.length === 0) {
            setError("Location not found. Try a different query.");
            setWeather(null);
            return;
          }
          const nomPlace = nomData[0];
          const place = {
            name: nomPlace.display_name.split(",")[0],
            admin1: null,
            country: null,
            latitude: parseFloat(nomPlace.lat),
            longitude: parseFloat(nomPlace.lon),
          };
          // continue with this place
          const lat = place.latitude;
          const lon = place.longitude;
          setCity(place.name);
          const res = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_mean,weather_code&timezone=auto`
          );
          const data = await res.json();
          setWeather(data);
          return;
        } catch (nomErr) {
          console.error("Nominatim fallback error:", nomErr);
          setError("Location not found. Try a different query.");
          setWeather(null);
          return;
        }
      }
      const place = geoData.results[0];
      const lat = place.latitude;
      const lon = place.longitude;
      // optionally update city to normalized name
      setCity(`${place.name}${place.admin1 ? `, ${place.admin1}` : ""}${place.country ? `, ${place.country}` : ""}`);

      const res = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_mean,weather_code&timezone=auto`
      );
      const data = await res.json();
      setWeather(data);
    } catch (err) {
      console.error("fetchWeather error:", err);
      setError("Failed to fetch weather. Please try again.");
      setWeather(null);
    } finally {
      setLoadingWeather(false);
    }
  };

  const getWeatherType = (code) => {
    if (!code) return "default";
    if ([0].includes(code)) return "clear";
    if ([1, 2, 3].includes(code)) return "cloudy";
    if ([45, 48, 51, 53, 55].includes(code)) return "foggy";
    if ([61, 63, 65, 80, 81, 82].includes(code)) return "rainy";
    if ([71, 73, 75, 77].includes(code)) return "snowy";
    if ([95, 96, 99].includes(code)) return "stormy";
    return "default";
  };

  const weatherType = getWeatherType(weather?.current?.weather_code);

  const bgMap = {
    // Light, bright backgrounds for all weather types
    clear: "linear-gradient(to bottom, #fffef0, #ffffff)",
    cloudy: "linear-gradient(to bottom, #f3f4f6, #ffffff)",
    rainy: "linear-gradient(to bottom, #e0f2fe, #ffffff)",
    foggy: "linear-gradient(to bottom, #f8fafc, #ffffff)",
    snowy: "linear-gradient(to bottom, #f0f9ff, #ffffff)",
    stormy: "linear-gradient(to bottom, #eef2ff, #ffffff)",
    default: "linear-gradient(to bottom, #f8fafc, #ffffff)",
  };

  // Vibrant accent pairs per weather type for buttons and highlights
  const accentMap = {
    clear: ["#f59e0b", "#fbbf24"], // amber
    cloudy: ["#6366f1", "#8b5cf6"], // indigo → violet
    rainy: ["#0ea5e9", "#38bdf8"], // sky blues
    foggy: ["#64748b", "#94a3b8"], // slate
    snowy: ["#60a5fa", "#93c5fd"], // light blue
    stormy: ["#4f46e5", "#2563eb"], // indigo → blue
    default: ["#2563eb", "#60a5fa"],
  };
  const [accent1, accent2] = accentMap[weatherType] || accentMap.default;

  return (
    <div
      className="app-container"
      style={{
        minHeight: "100vh",
        background: bgMap[weatherType],
        transition: "background 0.5s ease",
        color: "#111827",
        padding: "2rem",
        // expose accent colors to CSS
        "--accent": accent1,
        "--accent-2": accent2,
      }}
    >

      <div className="app-shell">
        <h1 style={{ marginTop: 0, marginBottom: "1rem", color: accent1 }}>
          Weather Dashboard
        </h1>
        <div className="search-row">
          <input
            className="input"
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Search city or place"
          />
          <button
            className="btn btn-primary"
            onClick={() => fetchWeather(city)}
            disabled={loadingWeather}
          >
            {loadingWeather ? "Loading..." : "Search"}
          </button>
        </div>

      {error && (
        <p style={{ color: "#b91c1c", marginTop: "10px" }}>{error}</p>
      )}

      {weather && (
        <>
          <div
            style={{
              marginTop: "2rem",
              background: "#ffffff",
              borderRadius: "12px",
              padding: "1.5rem",
              border: "1px solid #e5e7eb",
              boxShadow: "0 10px 24px rgba(0,0,0,0.08)",
            }}
            className="card card--accent"
          >
            <h2>Current Conditions</h2>
            <p style={{ fontSize: "2rem", fontWeight: "bold" }}>
              {formatTemp(weather.current.temperature_2m)}
            </p>
            <p>Humidity: {weather.current.relative_humidity_2m}%</p>
            <p>Wind: {weather.current.wind_speed_10m} km/h</p>
          </div>

          <div style={{ marginTop: "2rem" }}>
            <h2>7-Day Forecast</h2>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "1rem",
                marginTop: "1rem",
              }}
            >
              {weather.daily.time.map((day, idx) => (
                <div
                  key={day}
                  style={{ flex: "1 1 120px" }}
                  className="day-card"
                >
                  <p style={{ fontWeight: "bold" }}>
                    {new Date(day).toDateString().slice(0, 10)}
                  </p>
                  <p>{formatTemp(weather.daily.temperature_2m_max[idx])}</p>
                  <p>{formatTemp(weather.daily.temperature_2m_min[idx])}</p>
                  <p>💧 {weather.daily.precipitation_probability_mean[idx]}%</p>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
      </div>
    </div>
  );
}
