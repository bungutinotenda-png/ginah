import React from 'react';
import { HeartParticle } from '../types';

interface HeartParticlesProps {
  particles: HeartParticle[];
}

export default function HeartParticles({ particles }: HeartParticlesProps) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-40">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute pointer-events-none select-none transition-opacity duration-100"
          style={{
            left: 0,
            top: 0,
            transform: `translate3d(${p.x}px, ${p.y}px, 0) scale(${p.scale}) rotate(${p.spin}deg)`,
            opacity: p.opacity,
            fontSize: `${p.size}px`,
          }}
        >
          {p.emoji ? (
            <span className="filter drop-shadow-[0_2px_5px_rgba(251,113,133,0.3)]">
              {p.emoji}
            </span>
          ) : (
            <span
              className="filter drop-shadow-[0_2px_5px_rgba(251,113,133,0.3)]"
              style={{ color: p.color }}
            >
              ❤️
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
