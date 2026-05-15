import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import { fetchWeather } from "../services/weatherService";
import CityImg from "../components/CityImg";
import ForestCard from "../components/ForestCard";

function Details() {
  const API_KEY = "9762f8a84b4d7df3e7671f84bba714d4";

  const { cityName } = useParams();
  const navigate = useNavigate();
  const [weather, setWeather] = useState(null);
  const [cityImage, setCityImage] = useState(null);
  const [ forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
let cadena = cityName;
const buscar = "Province";
let partes = cadena.includes(buscar) ? cadena.split(' ')[0] : cadena;
  useEffect(() => {
    const getDetails = async () => {
      setLoading(true);
      try {
        const data = await fetchWeather(cityName);
        setWeather(data);
      } catch (err) {
        setError("No se pudo cargar la información de la ciudad.");
      } finally {
        setLoading(false);
      }
    };

    if (cityName) {
      getDetails();
      getCityImage(partes);
      getForecast(cityName);
    }
  }, [cityName]);




const getDailyForecast = (list) => {
  return list.filter(reading => reading.dt_txt.includes("12:00:00"));
};

  const getCityImage = async (cityName) => {
    try {
      const response = await fetch(
        `https://api.unsplash.com/search/photos?query=${cityName}&client_id=ZZ_2_OXVlEUSjMDNmZoElvl34Jhb3iDxkEpcW4ehowY&per_page=1`,
      );
      const data = await response.json();
      setCityImage(data.results[0]?.urls?.regular);
    } catch (error) {
      console.error("Error cargando imagen de Unsplash:", error);
    }
  };

  const getForecast = async (cityName) => {
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&appid=${API_KEY}&units=metric&lang=es`,
      );
      const data = await response.json();
   setForecast(getDailyForecast(data.list));
    } catch (error) {
      console.error("Error cargando imagen de Unsplash:", error);
    }
  };

  if (loading)
    return (
      <MainLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <p className="text-primary animate-pulse text-headline-sm">
            Cargando detalles de {cityName}...
          </p>
        </div>
      </MainLayout>
    );

  if (error)
    return (
      <MainLayout>
        <div className="flex flex-col items-center justify-center min-h-[60vh]">
          <p className="text-error text-headline-sm mb-4">{error}</p>
          <button
            onClick={() => navigate("/")}
            className="bg-primary text-white px-6 py-2 rounded-full hover:bg-primary/90 transition-colors"
          >
            Volver al inicio
          </button>
        </div>
      </MainLayout>
    );

  return (
    <MainLayout>
      <div className="px-container-padding-mobile md:px-container-padding-desktop max-w-7xl mx-auto ">
        <button 
          onClick={() => navigate('/')}
          className="flex items-center text-primary mb-8 hover:underline"
        >
          <span className="material-symbols-outlined mr-2">arrow_back</span>
          Volver
        </button>

        <section className="grid grid-cols-2  gap-4">
          <div>
            <div className="mt-40 flex ">
              <h1 className="text-display-md text-on-surface mb-2 text-4xl font-bold mr-5">
                {weather.city}
              </h1>
              <p className="text-headline-sm text-on-surface-variant opacity-70 ">
                {weather.country}
              </p>
            </div>
            <div className="flex ">
              <span className="text-display-lg text-primary mr-5">
                {Math.round(weather.temp)}° C
              </span>

              <div className="grid grid-col-1">
                <p className="text-sm text-on-surface-variant capitalize">
                  {weather.condition}
                </p>
                <p className="text-sm text-on-surface-variant capitalize">
                  {weather.humidity}% humedad
                </p>
              </div>
            </div>
          </div>

          <div>
            <CityImg cityImage={cityImage} alt={weather.city} />
          </div>
        </section>

        <section className="mt-20 ">
          <h1 className="text-display-sm text-on-surface mb-2 text-xl font-semibold mr-5">
            Detalles Diarios
          </h1>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <span className="material-symbols-outlined text-primary mb-2">
                thermostat
              </span>
              <p className="text-label-md text-on-surface-variant">Máxima</p>
              <p className="text-lg text-on-surface">
                {Math.round(weather.high)}°
              </p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <span className="material-symbols-outlined text-primary mb-2">
                ac_unit
              </span>
              <p className="text-label-md text-on-surface-variant">Mínima</p>
              <p className="text-lg text-on-surface">
                {Math.round(weather.low)}°
              </p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <span className="material-symbols-outlined text-primary mb-2">
                humidity_percentage
              </span>
              <p className="text-label-md text-on-surface-variant">Humedad</p>
              <p className="text-lg text-on-surface">{weather.humidity}%</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <span className="material-symbols-outlined text-primary mb-2">
                air
              </span>
              <p className="text-label-md text-on-surface-variant">Viento</p>
              <p className="text-lg text-on-surface">{weather.wind} km/h</p>
            </div>
          </div>
        </section>

        <section className="mt-20">
          <h1 className="text-display-sm text-on-surface mb-2 text-xl font-semibold mr-5">
            Pronostico del Tiempo
          </h1>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mt-10">
            {forecast?.map((item) => (
              <ForestCard key={item.dt} forecast={item} />
            ))}
          </div>
        </section>
      </div>
    </MainLayout>
  );
}

export default Details;
