
import React, { useMemo } from 'react';

const NUM_CONFETTI = 150;
const COLORS = ['#ef4444', '#3b82f6', '#22c55e', '#eab308', '#a855f7'];

const ConfettiPiece: React.FC = () => {
  const style = useMemo(() => {
    const size = Math.random() * 8 + 5;
    const left = Math.random() * 100;
    const fallDuration = Math.random() * 5 + 5;
    const spinDuration = Math.random() * 2 + 1;
    const delay = Math.random() * -10;
    const color = COLORS[Math.floor(Math.random() * COLORS.length)];
    
    return {
      width: `${size}px`,
      height: `${size / 2}px`,
      left: `${left}%`,
      backgroundColor: color,
      animationDuration: `${fallDuration}s, ${spinDuration}s`,
      animationDelay: `${delay}s`,
    };
  }, []);

  return <div className="confetti" style={style} />;
};

const Confetti: React.FC = () => {
  const pieces = useMemo(() => 
    Array.from({ length: NUM_CONFETTI }).map((_, i) => (
      <ConfettiPiece key={i} />
    )), 
  []);

  return <div className="absolute top-0 left-0 w-full h-full pointer-events-none">{pieces}</div>;
};

export default Confetti;
