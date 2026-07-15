import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Balloon, HeartParticle } from '../types';
import { playPopSound } from '../utils/soundEffects';

interface FloatingBalloonsProps {
  balloons: Balloon[];
  onPop: (id: string, clientX: number, clientY: number) => void;
  popAllSignal: number;
}

export default function FloatingBalloons({ balloons, onPop, popAllSignal }: FloatingBalloonsProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // When parent signals to pop all balloons
  useEffect(() => {
    if (popAllSignal === 0) return;

    // Pop each non-popped balloon sequentially with a slight delay for cascading effect
    let delay = 0;
    balloons.forEach((b) => {
      if (!b.isPopped) {
        setTimeout(() => {
          // Find balloon DOM element to get its coordinates
          const el = document.getElementById(`balloon-${b.id}`);
          if (el) {
            const rect = el.getBoundingClientRect();
            onPop(b.id, rect.left + rect.width / 2, rect.top + rect.height / 2);
          } else {
            // Fallback to random coordinate
            onPop(b.id, window.innerWidth * (b.x / 100), window.innerHeight * 0.4);
          }
        }, delay);
        delay += 120; // 120ms delay between pops
      }
    });
  }, [popAllSignal]);

  const handleBalloonClick = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    onPop(id, e.clientX, e.clientY);
  };

  return (
    <div
      ref={containerRef}
      id="balloons-container"
      className="absolute inset-0 overflow-hidden pointer-events-none z-10"
    >
      <AnimatePresence>
        {balloons.map((b) => {
          if (b.isPopped) return null;

          return (
            <motion.div
              key={b.id}
              id={`balloon-${b.id}`}
              className="absolute pointer-events-auto cursor-pointer select-none group"
              style={{
                left: `${b.x}%`,
                width: b.size,
                height: b.size * 1.2, // Slightly taller for classic balloon shape
              }}
              initial={{ y: '110vh' }}
              animate={{
                y: b.y,
              }}
              exit={{
                scale: [1, 1.2, 0],
                opacity: 0,
                transition: { duration: 0.15 }
              }}
              transition={{
                y: {
                  duration: b.speed,
                  ease: 'linear',
                  repeat: Infinity,
                },
              }}
              onClick={(e) => handleBalloonClick(e, b.id)}
            >
              {/* Balloon shape */}
              <div
                className="relative w-full h-full rounded-full shadow-lg flex items-center justify-center transition-transform duration-300 group-hover:scale-105 active:scale-95"
                style={{
                  background: b.color,
                  boxShadow: 'inset -5px -5px 15px rgba(0,0,0,0.15), 0 10px 20px rgba(0,0,0,0.1)',
                }}
              >
                {/* Gloss / Shine effect on balloon */}
                <div className="absolute top-[10%] left-[15%] w-[25%] h-[15%] bg-white/40 rounded-full blur-[1px] transform -rotate-12" />

                {/* Heart / Teddy emoji inside */}
                <span 
                  className="text-xl sm:text-2xl filter drop-shadow-sm select-none transform animate-bounce" 
                  style={{ animationDuration: '3s' }}
                >
                  {b.emoji}
                </span>

                {/* Little knot at the bottom */}
                <div
                  className="absolute bottom-[-4px] left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[8px]"
                  style={{ borderBottomColor: b.color.includes('linear-gradient') ? '#f43f5e' : 'rgba(244, 63, 94, 0.8)' }}
                />

                {/* Dangling visual string with sway animation */}
                <svg
                  className="absolute bottom-[-50px] left-1/2 transform -translate-x-1/2 w-4 h-12 overflow-visible"
                  style={{ pointerEvents: 'none' }}
                >
                  <path
                    d="M 8 0 Q 2 12, 8 24 T 8 48"
                    fill="none"
                    stroke="rgba(255,255,255,0.4)"
                    strokeWidth="1.5"
                    className="origin-top"
                    style={{
                      animation: 'sway 4s ease-in-out infinite alternate',
                    }}
                  />
                </svg>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>

      <style>{`
        @keyframes sway {
          0% { transform: rotate(-8deg); }
          100% { transform: rotate(8deg); }
        }
      `}</style>
    </div>
  );
}
