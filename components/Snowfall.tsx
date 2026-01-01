
import React, { useMemo } from 'react';

const NUM_SNOWFLAKES = 100;

interface SnowflakeProps {
  id: number;
}

const Snowflake: React.FC<SnowflakeProps> = () => {
  const style = useMemo(() => {
    const size = Math.random() * 4 + 2; // tamaño entre 2px y 6px
    const left = Math.random() * 100;
    const fallDuration = Math.random() * 10 + 10;
    const swayDuration = Math.random() * 4 + 4;
    const delay = Math.random() * -20;
    
    return {
      width: `${size}px`,
      height: `${size}px`,
      left: `${left}%`,
      animationDuration: `${fallDuration}s, ${swayDuration}s`,
      animationDelay: `${delay}s`,
    };
  }, []);

  return <div className="snowflake" style={style} />;
};

const Snowfall: React.FC = () => {
  const snowflakes = useMemo(() => 
    Array.from({ length: NUM_SNOWFLAKES }).map((_, i) => (
      <Snowflake key={i} id={i} />
    )), 
  []);

  return <div className="absolute top-0 left-0 w-full h-full pointer-events-none">{snowflakes}</div>;
};

export default Snowfall;
