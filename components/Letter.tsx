
import React from 'react';

export type AnimationStep = 'closed' | 'opening' | 'open';

interface Props {
  step: AnimationStep;
}

const InteractiveCard: React.FC<Props> = ({ step }) => {
  const isOpening = step === 'opening' || step === 'open';
  const isLetterVisible = step === 'open';

  return (
    <div className={`relative w-[300px] h-[200px] md:w-[420px] md:h-[280px] perspective-[1200px] select-none transition-opacity duration-500 ${isOpening ? 'opacity-100' : 'opacity-0'}`}>
      
      {/* Carta */}
      <div 
        className={`absolute w-full h-full p-6 bg-amber-100 transition-all duration-1000 ease-in-out origin-bottom ${isLetterVisible ? 'z-20' : 'z-0'}`}
        style={{ transform: isLetterVisible ? 'translateY(-60%)' : 'translateY(0%)', opacity: isLetterVisible ? 1 : 0 }}
      >
        <div className="text-center text-black">
            <h2 className="mb-2 text-sm md:text-base">Feliz año nuevo.</h2>
            <p className="my-2 text-xs leading-relaxed md:my-4 md:text-sm md:leading-loose">
                Que todo lo bueno te encuentre, te siga y se quede contigo. Un abrazo.
            </p>
            <p className="mt-4 text-sm md:mt-6 md:text-base">
                - Ross
            </p>
        </div>
      </div>
      
      {/* Cuerpo del sobre (detrás) */}
      <div className="absolute w-full h-full bg-red-800" />
      
      {/* Cuerpo del sobre (frente) */}
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-red-700" />

      {/* Solapa del sobre */}
      <div
        className={`absolute top-0 left-0 w-full h-1/2 bg-red-600 transition-transform duration-1000 ease-in-out z-10`}
        style={{
          transformOrigin: 'top center',
          clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
          transform: isOpening ? 'rotateX(180deg)' : 'rotateX(0deg)',
        }}
      />
    </div>
  );
};

export default InteractiveCard;
