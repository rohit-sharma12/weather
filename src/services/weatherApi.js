export const getWeather = async (lat, lon) => {
    const res = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,uv_index,precipitation&daily=temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_probability_max,windspeed_10m_max&hourly=temperature_2m,relative_humidity_2m,precipitation,visibility,windspeed_10m&timezone=auto`
    );

    if (!res.ok) throw new Error("Weather API failed");

    return res.json();
};