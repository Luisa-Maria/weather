import React from 'react';

const CityImg = ({ cityImage, alt }) => {
  // We use a custom border-radius to create the "blob" / abstract oval shape
  const blobStyle = {
    borderRadius: '45% 55% 64% 36% / 47% 41% 59% 53%'
  };

  return (
    <div 
      className="relative w-[320px]  aspect-square mx-auto border-[12px] border-primary/20 p-2 overflow-hidden shadow-2xl transition-all duration-700 "
      style={blobStyle}
    >
      <div 
        className="w-full h-full overflow-hidden"
        style={blobStyle}
      >
        <img 
          src={cityImage || "/src/assets/img/prueba.jpg"} 
          alt={alt} 
          className="object-cover w-full h-full object-center transition-transform duration-700 " 
        />
      </div>

    </div>
  );
};

export default CityImg;