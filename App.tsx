
import React, { useState } from 'react';
import InteractiveCard from './components/Letter';
import Snowfall from './components/Snowfall';

export type AnimationStep = 'closed' | 'specialText' | 'opening' | 'open';

const App: React.FC = () => {
  const [step, setStep] = useState<AnimationStep>('closed');

  const handleInteraction = () => {
    if (step !== 'closed') return;

    setStep('specialText');
    setTimeout(() => setStep('opening'), 2000); // "Eres especial" se muestra durante 2s
    setTimeout(() => setStep('open'), 3500); // El sobre se abre durante 1.5s, luego la carta se desliza
  };

  return (
    <main 
      className="relative w-screen h-screen overflow-hidden bg-black flex items-center justify-center font-pixel cursor-pointer"
      onClick={handleInteraction}
    >
      {step === 'closed' && (
        <p className="text-white/80 animate-pulse text-center p-4">Toca para abrir tu carta</p>
      )}
      {step === 'specialText' && (
        <p className="text-2xl md:text-4xl text-white text-center p-4">Eres especial</p>
      )}

      {(step === 'opening' || step === 'open') && <InteractiveCard step={step} />}

      {step === 'open' && <Snowfall />}
    </main>
  );
};

export default App;
