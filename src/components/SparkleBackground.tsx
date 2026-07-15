import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface Particle {
  id: number;
  x: number; // horizontal percentage
  delay: number;
  duration: number;
  size: number;
  type: 'heart' | 'sparkle' | 'bubble';
  color: string;
}

export default function SparkleBackground() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const types: ('heart' | 'sparkle' | 'bubble')[] = ['heart', 'sparkle', 'bubble'];
    const colors = [
      'text-rose-300/40',
      'text-pink-300/40',
      'text-purple-300/40',
      'text-rose-200/50',
      'text-white/30'
    ];

    const generated = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 15,
      duration: 15 + Math.random() * 20, // Slow, peaceful drift
      size: 10 + Math.random() * 20, // 10px to 30px
      type: types[Math.floor(Math.random() * types.length)],
      color: colors[Math.floor(Math.random() * colors.length)]
    }));

    setParticles(generated);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className={`absolute bottom-[-50px] ${particle.color} pointer-events-none select-none`}
          style={{
            left: `${particle.x}%`,
            fontSize: `${particle.size}px`,
          }}
          initial={{ y: 0, opacity: 0, scale: 0.5 }}
          animate={{
            y: '-110vh',
            opacity: [0, 0.7, 0.7, 0],
            scale: [0.5, 1, 1.2, 0.8],
            x: [0, Math.sin(particle.id) * 40, Math.cos(particle.id) * 30, Math.sin(particle.id) * 20],
            rotate: [0, Math.sin(particle.id) * 45, Math.cos(particle.id) * 90]
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          {particle.type === 'heart' && '❤️'}
          {particle.type === 'sparkle' && '✨'}
          {particle.type === 'bubble' && '🌸'}
        </motion.div>
      ))}

      {/* Decorative Sophisticated Dark gradient glowing spheres */}
      <div className="absolute inset-0 opacity-50 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-purple-950 rounded-full blur-[130px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-rose-950 rounded-full blur-[130px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-pink-950/30 rounded-full blur-[110px]" />
      </div>
    </div>
  );
}
