import React, { useState, useEffect } from 'react';
import MainLayout from '../layouts/MainLayout';
import SearchBar from '../components/SearchBar';
import WeatherCard from '../components/WeatherCard';
import { fetchWeather } from '../services/weatherService';

function Home() {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [popularCities, setPopularCities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (searchCity = city) => {
    if (!searchCity) return;
    setLoading(true);
    setError(null);
    try {
      const data = await fetchWeather(searchCity);
      setWeatherData(data);
    } catch (err) {
      setError('Could not find city. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const loadPopular = async () => {
      const cities = ['Cali', 'Bogota', 'Barranquilla'];
      const data = await Promise.all(cities.map(c => fetchWeather(c)));
      setPopularCities(data);
    };
    loadPopular();
  }, []);

  return (
    <MainLayout>
      <section className="px-container-padding-mobile md:px-container-padding-desktop max-w-7xl mx-auto text-center mb-section-gap">
        <h1 className="text-display-lg-mobile md:text-display-lg text-on-surface mb-6">
          Respira la <span className="text-primary">frescura</span> de un cielo claro.
        </h1>
        <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto mb-12">
          Información meteorológica en tiempo real.
        </p>
        
        <SearchBar 
          value={city} 
          onChange={setCity} 
          onSearch={() => handleSearch()} 
        />

        {loading && <p className="mt-8 text-primary animate-pulse">Buscando ciudad...</p>}
        {error && <p className="mt-8 text-error">{error}</p>}

        {weatherData && (
          <div className="mt-12 max-w-md mx-auto">
            <h2 className="text-headline-sm mb-6">Resultado actual</h2>
            <WeatherCard {...weatherData} />
          </div>
        )}
      </section>

      <section className="px-container-padding-mobile md:px-container-padding-desktop max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-headline-sm text-on-surface">Ciudades principales</h2>
            <p className="text-body-md text-on-surface-variant">El clima en colombia ahora</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {popularCities.map((data, i) => {
            return <WeatherCard key={i} {...data} />;
          })}
        </div>
      </section>

      <section className="px-container-padding-mobile md:px-container-padding-desktop max-w-7xl mx-auto mt-section-gap">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter h-full">
          <div className="relative overflow-hidden rounded-xl h-[400px] shadow-[0_10px_40px_-15px_rgba(0,109,62,0.08)] group">
            <img 
              src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1000" 
              alt="Mountain" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent"></div>
            <div className="absolute bottom-8 left-8 text-white text-left">
              <h4 className="text-headline-sm mb-2">El tiempo en el Mundo</h4>
            </div>
          </div>
          <div className="flex flex-col gap-gutter text-left">
            <div className="bg-surface-container-high p-8 rounded-xl flex-1 flex flex-col justify-center">
              <div className="mb-4 text-primary bg-primary-container/20 w-fit p-3 rounded-full">
                <span className="material-symbols-outlined">eco</span>
              </div>
              <h4 className="text-headline-sm text-on-surface mb-2">Ecologia</h4>
              <p className="text-body-md text-on-surface-variant">Consulta el tiempo en cualquier ciudad del mundo en tiempo real.</p>
            </div>
            <div className="bg-primary text-white p-8 rounded-xl flex-1 flex justify-between items-center group cursor-pointer overflow-hidden relative">
              <div>
                <h4 className="text-headline-sm mb-2">Aire Limpio</h4>
                <p className="text-label-md opacity-80">Cuidemos el planeta</p>
              </div>
              <span className="material-symbols-outlined text-5xl opacity-20 group-hover:opacity-100 transition-opacity duration-500 transform group-hover:translate-x-2">verified</span>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}

export default Home;
