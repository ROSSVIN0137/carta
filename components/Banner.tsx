
import React from 'react';

const Banner: React.FC = () => {
  return (
    <div
      className="absolute left-1/2 -translate-x-1/2 bg-red-700 text-white p-2 text-center text-sm md:text-lg"
      style={{
        animation: 'drop-banner 1s ease-out forwards',
        border: '4px solid #fde047',
        boxShadow: '0 0 0 4px #c2410c'
      }}
    >
      ¡Feliz 2026!
    </div>
  );
};

export default Banner;
