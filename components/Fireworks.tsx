
import React from 'react';

interface Props {
  x: number;
  y: number;
}

const PARTICLE_COUNT = 12;
const COLORS = ['#fde047', '#f87171', '#60a5fa', '#fafafa'];

const Fireworks: React.FC<Props> = ({ x, y }) => {
  return (
    <div className="absolute pointer-events-none" style={{ top: y, left: x }}>
      {Array.from({ length: PARTICLE_COUNT }).map((_, i) => {
        const angle = (360 / PARTICLE_COUNT) * i;
        const distance = Math.random() * 25 + 25;
        const color = COLORS[Math.floor(Math.random() * COLORS.length)];

        return (
          <div
            key={i}
            className="absolute w-1 h-1"
            style={{
              backgroundColor: color,
              transform: `rotate(${angle}deg) translateX(${distance}px)`,
              animation: `firework-explode 0.5s ease-out forwards`,
            }}
          />
        );
      })}
    </div>
  );
};

export default Fireworks;
