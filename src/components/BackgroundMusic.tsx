import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';

export default function BackgroundMusic() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const intervalRef = useRef<number | null>(null);
  const activeNodesRef = useRef<AudioNode[]>([]);
  const currentStepRef = useRef(0);

  // Frequency mapping for romantic musicbox synth
  const noteFreqs = {
    C3: 130.81, E3: 164.81, G3: 196.00, B3: 246.94, C4: 261.63, E4: 329.63, G4: 392.00, B4: 493.88,
    A2: 110.00, A3: 220.00, F2: 87.31, F3: 174.61, A4: 440.00, G2: 98.00, D4: 293.66, G5: 783.99,
    E5: 659.25, D5: 587.33, A5: 880.00, C5: 523.25
  };

  // 4-chord romantic progression: Cmaj9 -> Am9 -> Fmaj9 -> G11
  const progression = [
    {
      pad: ['C3', 'E3', 'G3', 'B3'],
      melody: ['E4', 'G4', 'B4', 'C5', 'E5', 'G5']
    },
    {
      pad: ['A2', 'C3', 'E3', 'G3'],
      melody: ['C4', 'E4', 'G4', 'A4', 'C5', 'E5']
    },
    {
      pad: ['F2', 'A3', 'C4', 'E4'],
      melody: ['A4', 'C5', 'E5', 'A5', 'G5', 'E5']
    },
    {
      pad: ['G2', 'B3', 'D4', 'G4'],
      melody: ['B4', 'D5', 'G5', 'A5', 'D5', 'B4']
    }
  ];

  // Safely stop all active audio nodes
  const stopAudio = () => {
    if (intervalRef.current) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    activeNodesRef.current.forEach((node) => {
      try {
        // If it's a SourceNode, stop it
        if ('stop' in node) {
          (node as any).stop();
        }
      } catch (e) {
        // Already stopped
      }
    });
    activeNodesRef.current = [];
  };

  const playMusicboxNode = (freq: number, time: number, duration: number, volume: number = 0.08) => {
    const ctx = audioCtxRef.current;
    if (!ctx) return;

    // Beautiful bell / musicbox sound using dual oscillators (sine + triangle)
    const osc = ctx.createOscillator();
    const subOsc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, time);

    subOsc.type = 'triangle';
    subOsc.frequency.setValueAtTime(freq * 0.5, time); // One octave below for warmth

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1200, time);
    filter.frequency.exponentialRampToValueAtTime(100, time + duration);

    // Cute bell envelope (fast attack, decaying release)
    gainNode.gain.setValueAtTime(0, time);
    gainNode.gain.linearRampToValueAtTime(volume, time + 0.02);
    gainNode.gain.exponentialRampToValueAtTime(0.001, time + duration);

    // Connections
    osc.connect(filter);
    subOsc.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc.start(time);
    subOsc.start(time);
    osc.stop(time + duration);
    subOsc.stop(time + duration);

    activeNodesRef.current.push(osc, subOsc, gainNode);
  };

  const playWarmPad = (freq: number, time: number, duration: number, volume: number = 0.03) => {
    const ctx = audioCtxRef.current;
    if (!ctx) return;

    // Warm, low-pass filtered triangle wave with slow attack and release
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, time);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(400, time);

    // Pad envelope
    gainNode.gain.setValueAtTime(0, time);
    gainNode.gain.linearRampToValueAtTime(volume, time + 1.5); // 1.5s fade in
    gainNode.gain.setValueAtTime(volume, time + duration - 1.5);
    gainNode.gain.exponentialRampToValueAtTime(0.001, time + duration);

    osc.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc.start(time);
    osc.stop(time + duration);

    activeNodesRef.current.push(osc, gainNode);
  };

  const playStep = () => {
    const ctx = audioCtxRef.current;
    if (!ctx) return;

    const chord = progression[currentStepRef.current];
    const now = ctx.currentTime;

    // Play pad chords (long holding notes, 4 seconds duration)
    chord.pad.forEach((note) => {
      const freq = noteFreqs[note as keyof typeof noteFreqs];
      if (freq) {
        playWarmPad(freq, now, 4.0, 0.035);
      }
    });

    // Play a gentle, twinkling musicbox melody arpeggio during the 4 seconds
    // Note times: 0s, 0.5s, 1s, 1.5s, 2s, 2.5s, 3s
    const melodyIndexes = [0, 1, 2, 3, 4, 5, 2, 1];
    melodyIndexes.forEach((idx, step) => {
      const delay = step * 0.5; // 500ms between melody notes
      const noteName = chord.melody[idx % chord.melody.length];
      const freq = noteFreqs[noteName as keyof typeof noteFreqs];

      if (freq && Math.random() > 0.15) { // 85% chance to play to keep it interesting
        // Twinkle sound duration
        const duration = 1.2 + Math.random() * 0.5;
        // Introduce tiny random offset to feel human-played
        const humanDelay = delay + (Math.random() * 0.04 - 0.02);
        playMusicboxNode(freq, now + humanDelay, duration, 0.07);
      }
    });

    // Go to next chord in progression
    currentStepRef.current = (currentStepRef.current + 1) % progression.length;
  };

  const startPlaying = async () => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }

    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }

    setIsPlaying(true);
    currentStepRef.current = 0;
    
    // Play first chord immediately
    playStep();

    // Schedule subsequent chords every 4 seconds
    intervalRef.current = window.setInterval(() => {
      playStep();
    }, 4000);
  };

  const handleToggle = () => {
    if (isPlaying) {
      stopAudio();
      setIsPlaying(false);
    } else {
      startPlaying();
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopAudio();
    };
  }, []);

  return (
    <div id="music-container" className="fixed top-4 right-4 z-50 flex items-center gap-2">
      <button
        id="btn-music-toggle"
        onClick={handleToggle}
        className={`flex items-center gap-2 px-3 py-2 rounded-full glass-btn transition-all duration-500 text-sm font-medium ${
          isPlaying 
            ? 'bg-rose-500/20 text-rose-600 border-rose-300/40 shadow-[0_0_15px_rgba(244,114,182,0.3)] animate-pulse' 
            : 'bg-white/10 text-white border-white/20'
        }`}
        title={isPlaying ? "Pause soothing melody" : "Play soothing melody"}
      >
        {isPlaying ? (
          <>
            <Volume2 className="w-4 h-4 text-rose-500 animate-bounce" />
            <span className="hidden sm:inline font-sans text-xs">Melody Playing</span>
            <div className="flex gap-0.5 items-end h-3 px-1">
              <span className="w-0.5 h-2 bg-rose-500 animate-pulse rounded-full"></span>
              <span className="w-0.5 h-3 bg-rose-500 animate-pulse rounded-full delay-100"></span>
              <span className="w-0.5 h-1.5 bg-rose-500 animate-pulse rounded-full delay-200"></span>
            </div>
          </>
        ) : (
          <>
            <VolumeX className="w-4 h-4 text-pink-200" />
            <span className="hidden sm:inline font-sans text-xs text-pink-100">Soothing Music</span>
            <Sparkles className="w-3 h-3 text-pink-200 animate-spin" style={{ animationDuration: '6s' }} />
          </>
        )}
      </button>
    </div>
  );
}
