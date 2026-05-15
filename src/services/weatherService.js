const API_KEY = '9762f8a84b4d7df3e7671f84bba714d4';
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

export const fetchWeather = async (city) => {
  const weatherTranslations = {
  "clear sky": "cielo despejado",
  "few clouds": "pocas nubes",
  "scattered clouds": "nubes dispersas",
  "broken clouds": "nubes rotas",
  "shower rain": "lluvia intensa",
  "rain": "lluvia",
  "thunderstorm": "tormenta",
  "snow": "nieve",
  "mist": "neblina",
  "overcast clouds": "nublado",
  "light rain": "lluvia ligera",
  "light snow": "nieve ligera",
  "heavy rain": "lluvia fuerte",
  "heavy snow": "nieve fuerte",
  "light shower rain": "lluvia ligera",
  "light shower snow": "nieve ligera",
  "heavy shower rain": "lluvia fuerte",
  "heavy shower snow": "nieve fuerte",
  "thunderstorm with light rain": "tormenta con lluvia ligera",
  "thunderstorm with heavy rain": "tormenta con lluvia fuerte",
  "thunderstorm with light snow": "tormenta con nieve ligera",
  "thunderstorm with heavy snow": "tormenta con nieve fuerte",
  "thunderstorm with rain": "tormenta con lluvia",
  "thunderstorm with snow": "tormenta con nieve",
};
  try {
    const response = await fetch(`${API_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`);
    if (!response.ok) throw new Error('City not found');
    const data = await response.json();
    let description = data.weather[0].description
    const translateWeather = (description) => {
  return weatherTranslations[description.toLowerCase()] || description;
};
    return {
      city: data.name,
      country: data.sys.country,
      temp: data.main.temp,
      condition: translateWeather(description),
      high: data.main.temp_max,
      low: data.main.temp_min,
      humidity: data.main.humidity,
      wind: data.wind.speed,
      icon : data.weather[0].icon
    };
  } catch (error) {
    console.error('Error fetching weather:', error);
    throw error;
  }
};

