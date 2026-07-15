/**
 * Romantic digital sound effects using the HTML5 Web Audio API.
 * Ensures the app has beautiful sensory feedback with zero external network lag.
 */

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

/**
 * Synthesizes a beautiful balloon pop / bubble sound.
 */
export function playPopSound() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gainNode = ctx.createGain();

  // Create a pleasant bubble pop frequency pitch bend
  osc.type = 'sine';
  osc.frequency.setValueAtTime(150, now);
  osc.frequency.exponentialRampToValueAtTime(800, now + 0.08); // Sweet pop swoop

  gainNode.gain.setValueAtTime(0, now);
  gainNode.gain.linearRampToValueAtTime(0.12, now + 0.01);
  gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

  osc.connect(gainNode);
  gainNode.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.15);
}

/**
 * Synthesizes a magical, cascading sparkle chime effect for sending virtual hugs or hearts.
 */
export function playSparkleSound() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  
  // Create 5 short high pitched bell-like notes rising quickly in pitch
  const frequencies = [523.25, 659.25, 783.99, 1046.50, 1318.51]; // C5, E5, G5, C6, E6
  
  frequencies.forEach((freq, index) => {
    const delay = index * 0.05; // Cascading chime timing
    const noteTime = now + delay;
    const osc = ctx.createOscillator();
    const subOsc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, noteTime);
    
    subOsc.type = 'triangle';
    subOsc.frequency.setValueAtTime(freq * 1.5, noteTime); // Adds harmonic shimmer
    
    gainNode.gain.setValueAtTime(0, noteTime);
    gainNode.gain.linearRampToValueAtTime(0.04, noteTime + 0.01);
    gainNode.gain.exponentialRampToValueAtTime(0.001, noteTime + 0.3);
    
    osc.connect(gainNode);
    subOsc.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    osc.start(noteTime);
    subOsc.start(noteTime);
    osc.stop(noteTime + 0.4);
  });
}
