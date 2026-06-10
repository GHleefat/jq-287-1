import { useEffect, useState } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  endX: number;
  endY: number;
  size: number;
  color: string;
  duration: number;
}

interface ParticlesProps {
  trigger: number;
  originX: number;
  originY: number;
  colors?: string[];
  count?: number;
}

export default function Particles({
  trigger,
  originX,
  originY,
  colors = ['#C4A35A', '#D4B87A', '#8B7355', '#A0826D'],
  count = 12,
}: ParticlesProps) {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    if (trigger === 0) return;

    const newParticles: Particle[] = Array.from({ length: count }, (_, i) => {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
      const distance = 30 + Math.random() * 50;
      return {
        id: Date.now() + i,
        x: originX,
        y: originY,
        endX: Math.cos(angle) * distance,
        endY: Math.sin(angle) * distance - 20,
        size: 4 + Math.random() * 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        duration: 400 + Math.random() * 300,
      };
    });

    setParticles(newParticles);

    const timer = setTimeout(() => {
      setParticles([]);
    }, 800);

    return () => clearTimeout(timer);
  }, [trigger, originX, originY, colors, count]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle absolute rounded-full"
          style={{
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            '--end-x': `${p.endX}px`,
            '--end-y': `${p.endY}px`,
            animationDuration: `${p.duration}ms`,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
