import axios from "axios";

export const getWeather = async (req, res) => {
  const city = req.params.city;
  const apiKey = process.env.WEATHER_KEY;

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    const { data } = await axios.get(url);

    const weatherData = {
      name: data.name,
      country: data.sys.country,
      temp: data.main.temp,
      feelsLike: data.main.feels_like,
      minTemp: data.main.temp_min,
      maxTemp: data.main.temp_max,
      humidity: data.main.humidity,
      pressure: data.main.pressure,
      windSpeed: data.wind.speed,
      visibility: (data.visibility / 1000).toFixed(1),
      condition: data.weather[0].main,
      description: data.weather[0].description,
      icon: data.weather[0].icon,
    };

    res.json(weatherData);
  } catch (error) {
    res.status(404).json({ message: "City not found" });
  }
};
