import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles, AlertCircle } from 'lucide-react';
import { Balloon, HeartParticle, LoveMessage } from './types';
import BackgroundMusic from './components/BackgroundMusic';
import SparkleBackground from './components/SparkleBackground';
import FloatingBalloons from './components/FloatingBalloons';
import HeartParticles from './components/HeartParticles';
import InteractiveCard from './components/InteractiveCard';
import { playPopSound, playSparkleSound } from './utils/soundEffects';

// Lists of romantic and comforting messages
const feelingResponses = [
  "I hope you're feeling a little stronger today, my sweet Doc bae ❤️",
  "You are the strongest woman I know, Sinikiwe. You'll recover soon ❤️",
  "I wish I could hold your hand, Doc bae, until you feel perfectly fine.",
  "God is your strength and comfort, my princess. Trust in Him! 🙏✨",
  "The Lord is your shepherd; He is restoring your physical strength right now.",
  "Sending you thousands of hugs and healing prayers, Sinikiwe.",
  "Every heartbeat of mine is wishing you, my lovely Doctor, a speedy recovery.",
  "You deserve all the tender love, care, and heavenly blessings in the world. ❤️",
  "I can't wait to see your beautiful smile again, Doc bae.",
  "My precious Sinikiwe, remember that God's grace is always sufficient for you. 🌸"
];

const loveResponses = [
  "You make my world brighter, Sinikiwe Ginah.",
  "My favorite place is beside you, my lovely Doc bae.",
  "You are my greatest blessing from God, my love.",
  "I love you more every single day, Sinikiwe.",
  "Even when you're sick, you're still the most beautiful woman on Earth.",
  "My heart belongs to you, Doc bae.",
  "Sending you a box of warm tea, soft blankets, and endless kisses. ☕🌸",
  "You are in my prayers and thoughts every single minute of the day. 🙏❤️",
  "Rest your beautiful eyes, my angel. May God grant you peaceful, deep sleep."
];

const surpriseResponses = [
  "If prayers and kisses could heal, you'd already be running around perfectly healthy! 😘",
  "I am counting the days until I can hug my favorite Doctor again.",
  "May the Lord renew your strength, my princess, and make you wings like eagles! 🦅✨",
  "You are stronger than this temporary setback, Doc bae.",
  "I'm sending you virtual soup seasoned with faith, hope, and infinite love! 🍲❤️",
  "There is a massive, warm, squeeze-tight hug waiting for you, Sinikiwe!"
];

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [balloons, setBalloons] = useState<Balloon[]>([]);
  const [particles, setParticles] = useState<HeartParticle[]>([]);
  const [activeMessage, setActiveMessage] = useState<LoveMessage | null>(null);
  const [popAllSignal, setPopAllSignal] = useState(0);
  const [showHugAlert, setShowHugAlert] = useState(false);

  // Audio helper context creation
  const audioInitializedRef = useRef(false);

  // Create initial balloons
  useEffect(() => {
    // Emojis to populate inside balloons
    const emojis = ['🧸', '❤️', '🌹', '🩹', '🍯', '🎈', '🌸', '🍭', '💖', '✨'];
    
    // Soft, premium gradients for balloons
    const colors = [
      'radial-gradient(circle, #f43f5e 0%, #be123c 100%)', // ruby red
      'radial-gradient(circle, #ec4899 0%, #be185d 100%)', // bubblegum pink
      'radial-gradient(circle, #f472b6 0%, #db2777 100%)', // hot pink
      'radial-gradient(circle, #d946ef 0%, #a21caf 100%)', // magenta purple
      'radial-gradient(circle, #fda4af 0%, #f43f5e 100%)', // pastel rose
      'radial-gradient(circle, #fb7185 0%, #e11d48 100%)', // sweet coral
      'radial-gradient(circle, #c084fc 0%, #7e22ce 100%)', // lavender
    ];

    const initialBalloons = Array.from({ length: 10 }).map((_, i) => ({
      id: `balloon-init-${i}`,
      x: 10 + Math.random() * 80, // percentage spacing
      y: '-120vh', // animate target is top
      color: colors[i % colors.length],
      size: 65 + Math.random() * 30, // 65px to 95px
      speed: 14 + Math.random() * 10, // float duration: 14s to 24s
      isPopped: false,
      emoji: emojis[i % emojis.length],
      swayRange: 15 + Math.random() * 20,
      swaySpeed: 0.5 + Math.random() * 1,
      phase: Math.random() * Math.PI * 2,
    }));

    setBalloons(initialBalloons);

    // Turn off loading gate after 2.2 seconds
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2200);

    return () => clearTimeout(timer);
  }, []);

  // Frame Loop for Particle Physics Simulation
  const requestRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);

  const updateParticles = (time: number) => {
    if (lastTimeRef.current !== 0) {
      setParticles((prevParticles) => {
        if (prevParticles.length === 0) return prevParticles;

        return prevParticles
          .map((p) => {
            // physics formulas
            // slow gentle float upwards (negative Y velocity) with slight horizontal wave drift
            const nextX = p.x + Math.cos(p.angle) * p.speed + Math.sin(time * 0.005 + p.id.charCodeAt(0)) * 0.25;
            const nextY = p.y - p.speed * 0.45; // Drift upwards
            const nextOpacity = p.opacity - 0.012; // fade out slowly
            const nextScale = p.scale - 0.005; // shrink slowly
            const nextSpin = p.spin + 1.2; // rotate gently

            return {
              ...p,
              x: nextX,
              y: nextY,
              opacity: nextOpacity,
              scale: nextScale > 0 ? nextScale : 0,
              spin: nextSpin,
            };
          })
          .filter((p) => p.opacity > 0); // Purge faded particles
      });
    }
    lastTimeRef.current = time;
    requestRef.current = requestAnimationFrame(updateParticles);
  };

  useEffect(() => {
    requestRef.current = requestAnimationFrame(updateParticles);
    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, []);

  // Spawn heart particles from a specific point
  const spawnHeartBurst = (x: number, y: number, count: number = 20, isHug: boolean = false) => {
    const emojis = ['❤️', '💖', '💝', '✨', '🌸', '🧸', '🌹', '🍭'];
    const newParticles: HeartParticle[] = Array.from({ length: count }).map((_, i) => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.5 + Math.random() * 4.5;
      const size = 14 + Math.random() * 18;
      const id = `particle-${Date.now()}-${i}-${Math.random()}`;

      return {
        id,
        x,
        y,
        size,
        color: ['#f43f5e', '#ec4899', '#f472b6', '#db2777', '#fda4af'][Math.floor(Math.random() * 5)],
        angle,
        speed,
        opacity: 1,
        scale: 0.8 + Math.random() * 0.6,
        spin: Math.random() * 360,
        emoji: isHug ? emojis[Math.floor(Math.random() * emojis.length)] : (Math.random() > 0.4 ? '❤️' : undefined)
      };
    });

    setParticles((prev) => [...prev, ...newParticles]);
  };

  // Button interactive actions
  const handleInteractiveBtnClick = (
    category: 'feeling' | 'love' | 'surprise' | 'hug',
    e: React.MouseEvent
  ) => {
    // Attempt audio context resume
    if (!audioInitializedRef.current) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        const dummyCtx = new AudioCtx();
        dummyCtx.resume();
        audioInitializedRef.current = true;
      }
    }

    let selectedText = "";
    if (category === 'feeling') {
      selectedText = feelingResponses[Math.floor(Math.random() * feelingResponses.length)];
      playPopSound();
      spawnHeartBurst(e.clientX, e.clientY, 15);
    } else if (category === 'love') {
      selectedText = loveResponses[Math.floor(Math.random() * loveResponses.length)];
      playPopSound();
      spawnHeartBurst(e.clientX, e.clientY, 18);
    } else if (category === 'surprise') {
      selectedText = surpriseResponses[Math.floor(Math.random() * surpriseResponses.length)];
      playPopSound();
      spawnHeartBurst(e.clientX, e.clientY, 18);
    } else if (category === 'hug') {
      selectedText = "❤️ BIGGEST HUG SENT! ❤️";
      playSparkleSound();
      
      // Giant screen burst of sparkly hearts
      const startX = window.innerWidth / 2;
      const startY = window.innerHeight * 0.55;
      spawnHeartBurst(startX, startY, 45, true);
      
      // Secondary cascades for premium aesthetic look
      setTimeout(() => spawnHeartBurst(startX - 100, startY - 50, 15, true), 150);
      setTimeout(() => spawnHeartBurst(startX + 100, startY - 50, 15, true), 300);

      setShowHugAlert(true);
      setTimeout(() => {
        setShowHugAlert(false);
      }, 3500);
    }

    if (category !== 'hug') {
      setActiveMessage({
        id: `${category}-${Date.now()}`,
        text: selectedText,
        category,
      });
    }
  };

  // Pop balloon callback
  const handleBalloonPop = (id: string, x: number, y: number) => {
    setBalloons((prev) =>
      prev.map((b) => (b.id === id ? { ...b, isPopped: true } : b))
    );
    playPopSound();
    // Burst of hearts from popped location
    spawnHeartBurst(x, y, 22);

    // Spawn a replacement balloon at bottom after a small delay to keep visual balance
    setTimeout(() => {
      setBalloons((prev) => {
        // If all balloons popped, don't spawn so user can reach clean screen or trigger Pop Balloon button again
        const activeCount = prev.filter(b => !b.isPopped).length;
        if (activeCount >= 10) return prev;

        const colors = [
          'radial-gradient(circle, #f43f5e 0%, #be123c 100%)',
          'radial-gradient(circle, #ec4899 0%, #be185d 100%)',
          'radial-gradient(circle, #f472b6 0%, #db2777 100%)',
          'radial-gradient(circle, #d946ef 0%, #a21caf 100%)',
          'radial-gradient(circle, #fda4af 0%, #f43f5e 100%)',
        ];
        const emojis = ['❤️', '💖', '🧸', '🌹', '✨', '🎈'];
        
        const newB: Balloon = {
          id: `balloon-spawn-${Date.now()}`,
          x: 10 + Math.random() * 80,
          y: '-120vh',
          color: colors[Math.floor(Math.random() * colors.length)],
          size: 65 + Math.random() * 25,
          speed: 15 + Math.random() * 8,
          isPopped: false,
          emoji: emojis[Math.floor(Math.random() * emojis.length)],
          swayRange: 15 + Math.random() * 15,
          swaySpeed: 0.5 + Math.random() * 0.8,
          phase: Math.random() * Math.PI * 2,
        };
        return [...prev, newB];
      });
    }, 1200);
  };

  // Trigger cascade pop of all balloons
  const handlePopAllBalloonsClick = (e: React.MouseEvent) => {
    // Spawns particles near bottom center to indicate cascade trigger
    spawnHeartBurst(e.clientX, e.clientY, 15);
    setPopAllSignal((prev) => prev + 1);
  };

  const activeBalloonsCount = balloons.filter((b) => !b.isPopped).length;

  return (
    <div id="main-app-container" className="relative w-full min-h-screen romantic-bg-dark flex flex-col justify-between overflow-x-hidden font-sans">
      
      {/* Loading Animation Intro Screen */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            id="loading-gate"
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-purple-950 text-white"
            exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
          >
            <motion.div
              className="text-center px-6"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              {/* Pulsing Loading Heart */}
              <motion.div
                className="inline-block mb-6 relative"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Heart className="w-16 h-16 text-rose-500 fill-rose-500 filter drop-shadow-[0_0_15px_rgba(244,63,94,0.6)]" />
                <Sparkles className="absolute top-0 right-0 w-6 h-6 text-pink-300 animate-bounce" />
              </motion.div>

              <h2 className="text-xl sm:text-2xl font-serif font-semibold tracking-wide text-rose-200 mb-2">
                Preparing a homecoming surprise for Sinikiwe Ginah (Doc bae)... 🧸✨
              </h2>
              <div className="w-32 h-1 bg-white/10 mx-auto rounded-full overflow-hidden mt-4">
                <motion.div 
                  className="h-full bg-gradient-to-r from-rose-500 to-pink-500" 
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 1.8, ease: "easeInOut" }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Ambient background particles */}
      <SparkleBackground />

      {/* Audio Controller Toggle */}
      <BackgroundMusic />

      {/* Floating balloons system layer */}
      <FloatingBalloons
        balloons={balloons}
        onPop={handleBalloonPop}
        popAllSignal={popAllSignal}
      />

      {/* High-fidelity custom physics particles layer */}
      <HeartParticles particles={particles} />

      {/* Main Content Area */}
      <main id="main-card-viewport" className="flex-grow flex items-center justify-center py-16 relative z-20">
        <InteractiveCard
          onBtnClick={handleInteractiveBtnClick}
          onPopBalloonsClick={handlePopAllBalloonsClick}
          activeMessage={activeMessage}
          onCloseMessage={() => setActiveMessage(null)}
          totalBalloonsRemaining={activeBalloonsCount}
        />
      </main>

      {/* Virtual Hug Splash Overlay Alert */}
      <AnimatePresence>
        {showHugAlert && (
          <motion.div
            id="virtual-hug-splash"
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-rose-950/40 backdrop-blur-sm pointer-events-none select-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="text-center bg-white/15 p-8 rounded-full border border-white/20 shadow-2xl flex flex-col items-center glow-box-pink"
              initial={{ scale: 0.6, y: -40 }}
              animate={{ scale: [0.6, 1.15, 1], y: 0 }}
              exit={{ scale: 0.6, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.175, 0.885, 0.32, 1.275] }}
            >
              {/* Massive virtual hearts sequence */}
              <div className="flex gap-1.5 justify-center mb-4 text-3xl sm:text-5xl animate-bounce">
                <span>❤️</span>
                <span>❤️</span>
                <span>❤️</span>
                <span>❤️</span>
                <span>❤️</span>
              </div>
              <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-white tracking-wider glow-text-pink leading-normal">
                BIGGEST HUG SENT!
              </h1>
              <p className="font-handwriting text-2xl sm:text-3xl text-pink-200 mt-2 font-bold leading-normal">
                squeeze you so tight!
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Decorative Signature Footer */}
      <footer id="signature-footer" className="w-full text-center py-8 px-6 pb-10 relative z-20 pointer-events-none select-none flex flex-col items-center gap-2">
        <div className="w-12 h-[1px] bg-white/20 mb-2"></div>
        <p className="text-sm font-light tracking-wide text-white/70 max-w-md">
          Welcome back home, my princess. The world is brighter now that you're here.
        </p>
        <p className="text-xs tracking-[0.3em] font-semibold text-pink-400 mt-1 uppercase">
          Love Always ❤️
        </p>
      </footer>
    </div>
  );
}
