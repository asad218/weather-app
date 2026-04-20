import { useEffect, useState } from "react"
import.meta.env.VITE_API_KEY 

function Front() {
    const [city , setCity] = useState("");
    const [weather , setWeather] = useState(null);
    const[error, setError] = useState("");
    const [loading , setLoading] = useState(false);
    const fetchWeather = async () => {
      if (!city.trim()) {
        setError("Please enter a city name");
        return;
      }

      setLoading(true)   // show spinner
      setError("")       // clear old errors

      const apiKey = import.meta.env.VITE_API_KEY;
      if (!apiKey) {
        setError("API Key is missing! Please check your .env file.");
        setLoading(false);
        return;
      }

      try {
        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`
        )
        const data = await res.json()

        if (res.status !== 200) {
          setError(data.message || "City not found!"); // display actual API error message
          setWeather(null);
        } else {
          setWeather(data)             // save the result
        }
      } catch (err) {
        setError("Network error! Please check your connection.");
      }

      setLoading(false)  // hide spinner
    }

    useEffect(() => {
      if (city == "") {
        setWeather(null);
        setError("");
      }
    }, [city])

    return(
        <>
        <input
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter city name"
        ></input>
         <button onClick={fetchWeather}>Search</button>

     {loading && <p>Loading...</p>}
    {error && <p>{error}</p>}

    {weather && (
      <div>
        <h2>{weather.name}</h2>
        <p>{weather.main.temp} °C</p>
        <p>{weather.weather[0].description}</p>
      </div>
    )}
        
        </>
    )
}

export default Front