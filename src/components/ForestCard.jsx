import React from "react";

const ForestCard = ({ forecast}) => {

    const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  return new Intl.DateTimeFormat('es-ES', { weekday: 'long', day: 'numeric' }).format(date);
};
  return (
    <div className="bg-surface-container-lowest p-4 rounded-lg shadow-lg flex flex-col items-center transition-shadow duration-300 hover:shadow-xl border border-outline-variant/20 group cursor-pointer">
      <p className="text-label-md text-on-surface-variant font-medium mb-2 group-hover:text-primary transition-colors">
        {formatDate(forecast.dt_txt)}
      </p>
      <div className="text-center">
        <p className="text-md text-on-surface font-bold">{Math.round(forecast.main.temp_max)}°</p>
        <p className="text-md font-semibold text-on-surface-variant capitalize mt-1"> {forecast.weather[0].description}</p>
        <p className="text-xs text-on-surface-variant capitalize mt-1 text-primary">{ Math.round(forecast.pop * 100)}% de probabilidad de lluvias</p>

      </div>
    </div>
  );
};

export default ForestCard;