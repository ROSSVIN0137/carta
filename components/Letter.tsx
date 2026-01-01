
import React, { useState, useEffect } from 'react';

export type AnimationStep = 'closed' | 'opening' | 'open';

interface Props {
  step: AnimationStep;
}

const Typewriter: React.FC<{ text: string; speed?: number; onDone?: () => void }> = ({ text, speed = 50, onDone }) => {
    const [displayedText, setDisplayedText] = useState('');
    const [isDone, setIsDone] = useState(false);

    useEffect(() => {
        setIsDone(false);
        setDisplayedText('');
        let i = 0;
        const intervalId = setInterval(() => {
            if (i < text.length) {
                setDisplayedText(prev => prev + text.charAt(i));
                i++;
            } else {
                clearInterval(intervalId);
                setIsDone(true);
                if (onDone) onDone();
            }
        }, speed);

        return () => clearInterval(intervalId);
    }, [text, speed, onDone]);

    return (
        <>
            {displayedText}
            {!isDone && <span className="inline-block w-2 h-4 md:w-3 md:h-5 bg-black ml-1 animate-ping" style={{ animation: 'blink-cursor 1s step-end infinite' }} />}
        </>
    );
};


const InteractiveCard: React.FC<Props> = ({ step }) => {
  const isOpening = step === 'opening' || step === 'open';
  const isLetterVisible = step === 'open';
  const fullMessage = "Feliz año nuevo.\n\nQue todo lo bueno te encuentre, te siga y se quede contigo. Un abrazo.\n\n\n- Ross";

  return (
    <div className={`relative w-[300px] h-[200px] md:w-[420px] md:h-[280px] perspective-[1200px] select-none transition-opacity duration-500 ${isOpening ? 'opacity-100' : 'opacity-0'}`}>
      
      {/* Carta */}
      <div 
        className={`absolute w-full h-full p-4 md:p-6 bg-amber-100 transition-all duration-1000 ease-in-out origin-bottom ${isLetterVisible ? 'z-20' : 'z-0'}`}
        style={{ transform: isLetterVisible ? 'translateY(-60%)' : 'translateY(0%)', opacity: isLetterVisible ? 1 : 0 }}
      >
        <div className="text-black text-xs md:text-sm whitespace-pre-line leading-relaxed md:leading-loose">
           {isLetterVisible && <Typewriter text={fullMessage} />}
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
      >
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-yellow-400 text-lg">★</div>
      </div>
    </div>
  );
};

export default InteractiveCard;
