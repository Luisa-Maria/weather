import React from 'react';
import { useNavigate } from 'react-router-dom';

const WeatherCard = ({ city, country, temp, condition, icon, humidity }) => {
  const navigate = useNavigate();
  const iconUrl = `https://openweathermap.org/img/wn/${icon}@4x.png`;

  const handleClick = () => {
    navigate(`/details/${encodeURIComponent(city)}`);
  };

  return (
    <div 
      onClick={handleClick}
      className="group bg-surface-container-lowest p-8 rounded-xl shadow-[0_10px_40px_-15px_rgba(0,109,62,0.08)] hover:shadow-[0_20px_50px_-10px_rgba(0,109,62,0.12)] transition-all duration-500 cursor-pointer border border-transparent hover:border-primary/20"
    >
      <div className="flex justify-between items-start mb-12">
        <div>
          <h3 className="text-headline-sm text-on-surface group-hover:text-primary transition-colors">
            {city}
          </h3>
          <p className="text-label-sm text-on-surface-variant">{country}</p>
        </div>
        <div className="">
          <img 
            src={iconUrl} 
            alt={condition} 
            className="w-12 h-12"
          />
        </div>
      </div>
      <div className="flex items-baseline gap-2">
        <span className="text-display-lg-mobile text-on-surface">{Math.round(temp)}°</span>
        <span className="text-label-md text-on-surface-variant capitalize">{condition}</span>
      </div>
      <div className="mt-6 pt-6 border-t border-outline-variant/30 flex justify-between text-on-surface-variant text-label-sm">
        <span>Humedad: {humidity}%</span>
        <span className="text-primary opacity-0 group-hover:opacity-100 transition-opacity">Ver detalles →</span>
      </div>
    </div>
  );
};

export default WeatherCard;

