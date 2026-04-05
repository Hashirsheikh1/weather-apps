import React, { useState } from "react";
import {
  RiSunFill,
  
  RiCloudy2Fill,

  RiRainyFill,

  RiMistFill,
  RiSnowyFill,

  RiThunderstormsFill,
} from "@remixicon/react"; 

export default function WeatherApp() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const apiKey = "YOUR_OPENWEATHERMAP_API_KEY"; 

  const fetchWeather = async () => {
    if (!city) return;
    setLoading(true);

    setError("");
    setWeather(null);

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );
      const data = await res.json();

    
      if (data.cod === 200) {
        setWeather(data);
        
      } else {
        setError("City not found!");
      }
    } catch {
      setError("Error fetching data!");
    }
    setLoading(false);
  };

  const handleKeyPress = (e) => {

    if (e.key === "Enter") fetchWeather();
  };

  const getIcon = () => {
    
    
    if (!weather) return null;
    const main = weather.weather[0].main.toLowerCase();

    if (main.includes("sun") || main.includes("clear")) return <RiSunFill size={70} color="#ffd700" />;
    
    if (main.includes("cloud")) return <RiCloudy2Fill size={70} color="#aad4f5" />;
    
    if (main.includes("rain")) return <RiRainyFill size={70} color="#4ea1df" />;
    if (main.includes("storm") || main.includes("thunder")) return <RiThunderstormsFill size={70} color="#f2e94e" />;
    
    if (main.includes("snow")) return <RiSnowyFill size={70} color="#a0e3ff" />;
    return <RiMistFill size={70} color="#c4c4c4" />;
  };

  return (
    <div className="weather-container">
        
      <div className="weather-card">
        <h1>Weather World</h1>

        <div className="search">
          <input
            type="text"
            placeholder="Enter city..."
            value={city}

            onChange={(e) => setCity(e.target.value)}

            onKeyPress={handleKeyPress}
          />
          <button onClick={fetchWeather}>Search</button>
        </div>

        {loading && <p className="message">Loading...</p>}
        {error && <p className="message error">{error}</p>}


        {weather && (
          <div className="weather-info">
        
            <div className="icon-container">{getIcon()}</div>
            <h2>{weather.name}, {weather.sys.country}</h2>
        
            <p className="temp">{Math.round(weather.main.temp)}°C</p>
            <p className="desc">{weather.weather[0].description}</p>
            <div className="details">
              <span>Humidity: {weather.main.humidity}%</span>
        
              <span>Wind: {weather.wind.speed} m/s</span>

            </div>



            
          </div>
        )}
      </div>
    </div>
  );
}
