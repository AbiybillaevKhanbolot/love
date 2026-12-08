import type { CSSProperties } from 'react';
import { useMemo } from 'react';

interface FloatingAtmosphereProps {
  colors: string[];
  intensity?: 'calm' | 'celebration';
}

interface Particle {
  id: number;
  kind: 'heart' | 'petal' | 'blossom';
  left: string;
  size: number;
  duration: string;
  delay: string;
  drift: string;
  rot: string;
  colorIndex: number;
  opacity: number;
}

export function FloatingAtmosphere({
  colors,
  intensity = 'calm',
}: FloatingAtmosphereProps) {
  const particles = useMemo<Particle[]>(() => {
    const count = intensity === 'celebration' ? 28 : 18;
    return Array.from({ length: count }, (_, idx) => {
      const kind: Particle['kind'] =
        idx % 3 === 0 ? 'heart' : idx % 3 === 1 ? 'petal' : 'blossom';
      return {
        id: idx,
        kind,
        left: `${((idx * 37 + 11) % 94) + 3}%`,
        size: 14 + ((idx * 7) % 16),
        duration: `${10 + ((idx * 3) % 9)}s`,
        delay: `-${(idx * 1.4) % 10}s`,
        drift: `${(idx % 2 === 0 ? 1 : -1) * (18 + ((idx * 9) % 34))}px`,
        rot: `${(idx % 2 === 0 ? 1 : -1) * (15 + ((idx * 11) % 40))}deg`,
        colorIndex: idx,
        opacity: 0.35 + ((idx % 4) * 0.12),
      };
    });
  }, [intensity]);

  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      aria-hidden="true"
    >
      {particles.map((p) => {
        const fill = colors[p.colorIndex % colors.length] || '#E11D48';
        const style = {
          left: p.left,
          bottom: '-48px',
          '--duration': p.duration,
          '--delay': p.delay,
          '--drift': p.drift,
          '--rot': p.rot,
          opacity: p.opacity,
        } as CSSProperties;

        return (
          <div key={p.id} className="absolute animate-float-up" style={style}>
            {p.kind === 'heart' && (
              <svg
                width={p.size}
                height={p.size}
                viewBox="0 0 24 24"
                fill={fill}
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            )}
            {p.kind === 'petal' && (
              <svg
                width={p.size}
                height={p.size}
                viewBox="0 0 24 24"
                fill={fill}
              >
                <path d="M12 2C16.5 6 19 11 16 17C14 20.5 10 20.5 8 17C5 11 7.5 6 12 2Z" />
              </svg>
            )}
            {p.kind === 'blossom' && (
              <svg
                width={p.size + 2}
                height={p.size + 2}
                viewBox="0 0 24 24"
                fill={fill}
              >
                <circle cx="12" cy="6" r="3.5" />
                <circle cx="17.5" cy="10.5" r="3.5" />
                <circle cx="15.5" cy="17" r="3.5" />
                <circle cx="8.5" cy="17" r="3.5" />
                <circle cx="6.5" cy="10.5" r="3.5" />
                <circle cx="12" cy="12.2" r="2.6" fill="#FDE68A" />
              </svg>
            )}
          </div>
        );
      })}
    </div>
  );
}
