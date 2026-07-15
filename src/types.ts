export interface Balloon {
  id: string;
  x: number; // percentage of screen width (0-100)
  y: number | string; // vertical target offset
  color: string; // CSS color or Tailwind class
  size: number; // diameter in pixels
  speed: number; // floating speed
  isPopped: boolean;
  emoji: string; // Emoji inside the balloon
  swayRange: number; // Max horizontal sway
  swaySpeed: number; // Speed of horizontal sway
  phase: number; // Sway angle offset
}

export interface HeartParticle {
  id: string;
  x: number;
  y: number;
  size: number;
  color: string;
  angle: number;
  speed: number;
  opacity: number;
  scale: number;
  spin: number;
  emoji?: string; // Optional custom emojis like 🌹 or 🧸
}

export interface LoveMessage {
  id: string;
  text: string;
  category: 'feeling' | 'love' | 'surprise' | 'hug';
}
