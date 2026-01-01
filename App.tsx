
import React, { useState } from 'react';
import InteractiveCard from './components/Letter';
import Confetti from './components/Confetti';
import Fireworks from './components/Fireworks';
import Banner from './components/Banner';

export type AnimationStep = 'closed' | 'specialText' | 'opening' | 'open';

interface Firework {
  id: number;
  x: number;
  y: number;
}

const App: React.FC = () => {
  const [step, setStep] = useState<AnimationStep>('closed');
  const [fireworks, setFireworks] = useState<Firework[]>([]);

  const handleInteraction = (e: React.MouseEvent<HTMLElement>) => {
    // Add fireworks on every click
    const newFirework: Firework = {
      id: Date.now() + Math.random(),
      x: e.clientX,
      y: e.clientY,
    };
    setFireworks(current => [...current, newFirework]);
    setTimeout(() => {
      setFireworks(current => current.filter(f => f.id !== newFirework.id));
    }, 1000);

    // Progress the animation sequence only on the first click
    if (step === 'closed') {
      setStep('specialText');
      setTimeout(() => setStep('opening'), 2000);
      setTimeout(() => setStep('open'), 3500);
    }
  };

  return (
    <main 
      className="relative w-screen h-screen overflow-hidden bg-black flex items-center justify-center font-pixel cursor-pointer"
      onClick={handleInteraction}
    >
      {fireworks.map(f => <Fireworks key={f.id} x={f.x} y={f.y} />)}

      {step === 'closed' && (
        <p className="text-white/80 animate-pulse text-center p-4">Toca para abrir tu carta</p>
      )}
      {step === 'specialText' && (
        <p className="text-2xl md:text-4xl text-white text-center p-4">Eres especial</p>
      )}

      {(step === 'opening' || step === 'open') && <InteractiveCard step={step} />}

      {step === 'open' && (
        <>
          <Confetti />
          <Banner />
        </>
      )}
    </main>
  );
};

export default App;
