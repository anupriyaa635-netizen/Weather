import { useState } from 'react'
import './App.css'

function App() {
  const [city, setCity] = useState('')
  const [weather, setWeather] = useState(null)

  const apiKey = '38829b62abaa9fece81ad0abacf139fe'

  const getWeather = async () => {
    if (!city) return

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`

    const response = await fetch(url)

    const data = await response.json()

    setWeather(data)
  }

  return (
    <div className="app">
      <div className="weather-card">
        <h1>Weather Now</h1>

        <p className="subtitle">
          Search any city and get live weather updates
        </p>

        <div className="search-box">
          <input
            type="text"
            placeholder="Enter city name"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />

          <button onClick={getWeather}>Search</button>
        </div>

        {weather && weather.main && (
          <div style={{ marginTop: '30px' }}>
            <h2>{weather.name}</h2>

            <h3>{weather.main.temp}°C</h3>

            <p>{weather.weather[0].description}</p>

            <p>Humidity: {weather.main.humidity}%</p>

            <p>Wind Speed: {weather.wind.speed} km/h</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App