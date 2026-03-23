import { useEffect, useState } from "react";
import { getWeather } from "../services/weatherApi";
import { getAirQuality } from "../services/airQualityApi";
import SearchBar from "../components/SearchBar";

const CurrentWeather = () => {
    const [coords, setCoords] = useState(null);
    const [locationName, setLocationName] = useState("Your Location");

    const [weather, setWeather] = useState(null);
    const [air, setAir] = useState(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);


    useEffect(() => {
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                setCoords({
                    lat: pos.coords.latitude,
                    lon: pos.coords.longitude,
                });
            },
            () => {
                setError("Location permission denied");
                setLoading(false);
            }
        );
    }, []);


    const handleSearch = ({ lat, lon, name }) => {
        console.log("Search clicked:", name);

        setCoords({ lat, lon });
        setLocationName(`${name}`);
    };

    useEffect(() => {
        if (!coords) return;

        const fetchData = async () => {
            try {
                setLoading(true);

                const [weatherData, airData] = await Promise.all([
                    getWeather(coords.lat, coords.lon),
                    getAirQuality(coords.lat, coords.lon),
                ]);

                setWeather(weatherData);
                setAir(airData);
            } catch {
                setError("Failed to fetch data");
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [coords]);

    if (error) return <p className="status">{error}</p>;

    const currentTemp = weather?.current?.temperature_2m;
    const minTemp = weather?.daily?.temperature_2m_min?.[0];
    const maxTemp = weather?.daily?.temperature_2m_max?.[0];

    const humidity = weather?.current?.relative_humidity_2m;
    const precipitation = weather?.current?.precipitation;
    const uv = weather?.current?.uv_index;

    const sunrise = weather?.daily?.sunrise?.[0];
    const sunset = weather?.daily?.sunset?.[0];

    const wind = weather?.daily?.windspeed_10m_max?.[0];
    const rainProb = weather?.daily?.precipitation_probability_max?.[0];

    const pm10 = air?.hourly?.pm10?.[0];
    const pm25 = air?.hourly?.pm2_5?.[0];
    const aqi = air?.hourly?.us_aqi?.[0];
    const co = air?.hourly?.carbon_monoxide?.[0];
    const no2 = air?.hourly?.nitrogen_dioxide?.[0];
    const so2 = air?.hourly?.sulphur_dioxide?.[0];
    return (
        <div className="container">
            <div className="header">
                <h1>🌤 Weather App</h1>
            </div>

            <SearchBar onSearch={handleSearch} />

            <div className="location">📍 {locationName}</div>
            {loading ? (
                <p className="status">Loading...</p>
            ) : (
                <div className="weather-grid">

                    <div className="card">
                        <h3>🌡 Temperature</h3>
                        <p>Current: {currentTemp ?? "N/A"}°C</p>
                        <p>Min: {minTemp ?? "N/A"}°C</p>
                        <p>Max: {maxTemp ?? "N/A"}°C</p>
                    </div>

                 
                    <div className="card">
                        <h3>💧 Atmosphere</h3>
                        <p>Humidity: {humidity ?? "N/A"}%</p>
                        <p>Precipitation: {precipitation ?? "N/A"} mm</p>
                        <p>UV Index: {uv ?? "N/A"}</p>
                    </div>

                 
                    <div className="card">
                        <h3>🌅 Sun Cycle</h3>
                        <p>Sunrise: {sunrise?.split("T")[1] ?? "N/A"}</p>
                        <p>Sunset: {sunset?.split("T")[1] ?? "N/A"}</p>
                    </div>

               
                    <div className="card">
                        <h3>🌬 Wind & Rain</h3>
                        <p>Wind Speed: {wind ?? "N/A"} km/h</p>
                        <p>Rain Probability: {rainProb ?? "N/A"}%</p>
                    </div>

                    
                    <div className="card">
                        <h3>🌫 Air Quality</h3>
                        <p>AQI: {aqi ?? "N/A"}</p>
                        <p>PM10: {pm10 ?? "N/A"}</p>
                        <p>PM2.5: {pm25 ?? "N/A"}</p>
                        <p>CO: {co ?? "N/A"}</p>
                        <p>NO2: {no2 ?? "N/A"}</p>
                        <p>SO2: {so2 ?? "N/A"}</p>
                    </div>

                </div>
            )}
        </div>
    );
};

export default CurrentWeather;