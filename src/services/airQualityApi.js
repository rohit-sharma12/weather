export const getAirQuality = async (lat, lon) => {
    const res = await fetch(
        `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&hourly=pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide,us_aqi`
    );

    const data = await res.json();
    console.log("Air Quality Data:", data); 

    return data;
};