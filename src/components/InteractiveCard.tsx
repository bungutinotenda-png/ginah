import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles, Smile, Mail, Gift, Popcorn, X, ChevronRight, Camera, BookOpen } from 'lucide-react';
import { LoveMessage } from '../types';
import coupleCollageImg from '../assets/images/romantic_couple_collage_1784127184063.jpg';
import vintageLoveLetterImg from '../assets/images/vintage_love_letter_1784127214097.jpg';

interface InteractiveCardProps {
  onBtnClick: (category: 'feeling' | 'love' | 'surprise' | 'hug', event: React.MouseEvent) => void;
  onPopBalloonsClick: (event: React.MouseEvent) => void;
  activeMessage: LoveMessage | null;
  onCloseMessage: () => void;
  totalBalloonsRemaining: number;
}

export default function InteractiveCard({
  onBtnClick,
  onPopBalloonsClick,
  activeMessage,
  onCloseMessage,
  totalBalloonsRemaining,
}: InteractiveCardProps) {

  const [isMemoriesOpen, setIsMemoriesOpen] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState<'collage' | 'letter'>('collage');

  // Category visual themes
  const getCategoryTheme = (cat: 'feeling' | 'love' | 'surprise' | 'hug') => {
    switch (cat) {
      case 'feeling':
        return {
          title: "A Comforting Thought for You",
          icon: <Smile className="w-5 h-5 text-emerald-400" />,
          accentBg: "bg-emerald-500/10",
          accentBorder: "border-emerald-300/30",
          badgeColor: "text-emerald-400 bg-emerald-500/20"
        };
      case 'love':
        return {
          title: "A Sweet Whisper of Love",
          icon: <Mail className="w-5 h-5 text-rose-400" />,
          accentBg: "bg-rose-500/10",
          accentBorder: "border-rose-300/30",
          badgeColor: "text-rose-400 bg-rose-500/20"
        };
      case 'surprise':
        return {
          title: "A Warm Surprise Note",
          icon: <Gift className="w-5 h-5 text-purple-400" />,
          accentBg: "bg-purple-500/10",
          accentBorder: "border-purple-300/30",
          badgeColor: "text-purple-400 bg-purple-500/20"
        };
      case 'hug':
        return {
          title: "A Magical Virtual Hug",
          icon: <Heart className="w-5 h-5 text-amber-400 animate-pulse" />,
          accentBg: "bg-amber-500/10",
          accentBorder: "border-amber-300/30",
          badgeColor: "text-amber-400 bg-amber-500/20"
        };
    }
  };

  return (
    <div id="card-wrapper" className="relative w-full max-w-lg mx-auto z-20 px-4">
      
      {/* Central Glassmorphism Card */}
      <motion.div
        id="greeting-glass-card"
        className="w-full rounded-3xl p-6 sm:p-8 text-center glass-card relative overflow-hidden flex flex-col items-center justify-center border border-white/10"
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Decorative corner rose elements from Sophisticated Dark design */}
        <div className="absolute top-2 right-2 p-3 opacity-15 text-3xl pointer-events-none select-none">🌹</div>
        <div className="absolute bottom-2 left-2 p-3 opacity-15 text-3xl pointer-events-none select-none">🌹</div>

        {/* Shimmering Top Aura */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-pink-500/20 to-transparent" />

        {/* Top Decorative Block */}
        <div className="flex items-center gap-3.5 mb-3">
          <div className="h-[1px] w-10 bg-pink-500/40"></div>
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.40em] font-light text-pink-400 select-none">A Healing Note</span>
          <div className="h-[1px] w-10 bg-pink-500/40"></div>
        </div>

        {/* Animated Floating Teddy Bear Illustration */}
        <motion.div
          id="teddy-illustration-container"
          className="relative flex items-center justify-center w-24 h-24 mb-4 rounded-full bg-white/[0.02] border border-white/10 shadow-inner"
          animate={{
            y: [0, -6, 0],
            boxShadow: [
              "0 10px 20px rgba(244,63,94,0.05)",
              "0 20px 30px rgba(244,63,94,0.15)",
              "0 10px 20px rgba(244,63,94,0.05)"
            ]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <div className="text-3xl sm:text-4xl filter drop-shadow-[0_4px_6px_rgba(0,0,0,0.2)] flex items-center gap-1 select-none">
            <span>🧸</span>
            <span className="text-lg absolute top-[-6px] right-2 animate-pulse">❤️</span>
            <span className="text-xl absolute bottom-1 right-1 transform rotate-12">🌹</span>
          </div>
          <Sparkles className="absolute top-1 left-2 w-4 h-4 text-pink-300 animate-spin" style={{ animationDuration: '6s' }} />
        </motion.div>

        {/* Romantic Title */}
        <h1
          id="main-romantic-title"
          className="font-serif text-2xl sm:text-3xl italic mb-4 drop-shadow-lg text-white select-none leading-snug"
        >
          ❤️ Welcome Back Home, Sinikiwe ❤️
          <span className="block text-xs sm:text-sm tracking-[0.25em] font-sans uppercase text-pink-300 font-bold mt-2">
            My Precious Doc Bae
          </span>
        </h1>

        {/* Beautiful Emotional Message */}
        <div className="border-t border-b border-white/5 py-4 my-2 max-w-md">
          <p
            id="intro-love-message"
            className="text-pink-50/95 text-[13px] sm:text-[15px] leading-relaxed font-serif italic tracking-wide"
          >
            "My beautiful Sinikiwe Ginah,
            <br />
            Welcome back home, my sweet Doc bae! I am so incredibly happy and grateful to have you back where you belong.
            <br /><br />
            I thank God for His abundant grace, for guarding your footsteps, and for giving you strength throughout your journey. He is our strength, our refuge, and our shield, and His blessings are shining brightly upon your return.
            <br /><br />
            Please take a deep breath, unwind completely, and know that you are home in my arms, surrounded by infinite love and warmth."
          </p>
        </div>

        {/* Emoji Strip */}
        <div className="flex justify-center items-center text-3xl gap-4 py-2 mb-6 border-b border-white/5 w-full select-none">
          <span>🧸</span><span>❤️</span><span>🌹</span>
        </div>

        {/* Memories / Memory Lane Section */}
        <div id="memories-section" className="w-full mb-6 relative z-10">
          <AnimatePresence initial={false}>
            {!isMemoriesOpen ? (
              <motion.button
                id="btn-open-memories"
                onClick={() => setIsMemoriesOpen(true)}
                className="group relative w-full p-4 rounded-2xl bg-gradient-to-r from-pink-950/30 via-rose-950/20 to-purple-950/30 border border-pink-500/20 hover:border-pink-500/40 shadow-lg flex items-center justify-between transition-all duration-300 text-white cursor-pointer overflow-hidden"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                {/* Visual hover background flare */}
                <div className="absolute inset-0 bg-gradient-to-r from-pink-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="flex items-center gap-3">
                  <span className="text-xl animate-pulse">📸</span>
                  <div className="text-left">
                    <span className="block font-sans text-xs tracking-widest uppercase font-semibold text-pink-300">Our Magical Memories</span>
                    <span className="block text-[11px] text-pink-100/60 font-light">See our beautiful couple collage & love letter...</span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 bg-pink-500/10 hover:bg-pink-500/20 border border-pink-400/20 px-2.5 py-1 rounded-full text-[10px] text-pink-300 uppercase tracking-widest font-bold">
                  View ✨
                </div>
              </motion.button>
            ) : (
              <motion.div
                id="memories-expanded-panel"
                className="w-full bg-white/[0.02] border border-white/10 rounded-2xl p-4 sm:p-5 shadow-2xl relative overflow-hidden"
                initial={{ opacity: 0, height: 0, scale: 0.95 }}
                animate={{ opacity: 1, height: 'auto', scale: 1 }}
                exit={{ opacity: 0, height: 0, scale: 0.95 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Header with Close Button */}
                <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/5">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-pink-400 animate-spin" style={{ animationDuration: '8s' }} />
                    <span className="font-sans text-xs sm:text-sm tracking-wider uppercase font-bold text-pink-300">✨ Our Memory Lane</span>
                  </div>
                  <button
                    id="btn-close-memories"
                    onClick={() => setIsMemoriesOpen(false)}
                    className="p-1 rounded-full bg-white/5 hover:bg-white/10 text-pink-300 hover:text-white transition-colors cursor-pointer"
                    title="Collapse memory lane"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Tab Selectors */}
                <div className="grid grid-cols-2 gap-2 mb-4">
                  <button
                    id="tab-collage"
                    type="button"
                    onClick={() => setActiveTab('collage')}
                    className={`flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-semibold tracking-wider transition-all cursor-pointer ${
                      activeTab === 'collage'
                        ? 'bg-gradient-to-r from-pink-500/20 to-rose-500/20 border border-pink-400/30 text-white shadow-md'
                        : 'bg-white/[0.02] border border-transparent text-[#e0d6cc]/60 hover:bg-white/5'
                    }`}
                  >
                    <Camera className="w-3.5 h-3.5 animate-pulse" />
                    <span>COUPLE COLLAGE</span>
                  </button>
                  <button
                    id="tab-letter"
                    type="button"
                    onClick={() => setActiveTab('letter')}
                    className={`flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-semibold tracking-wider transition-all cursor-pointer ${
                      activeTab === 'letter'
                        ? 'bg-gradient-to-r from-pink-500/20 to-rose-500/20 border border-pink-400/30 text-white shadow-md'
                        : 'bg-white/[0.02] border border-transparent text-[#e0d6cc]/60 hover:bg-white/5'
                    }`}
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>LOVE LETTER</span>
                  </button>
                </div>

                {/* Polaroid Frame Container */}
                <div className="flex justify-center w-full mb-3">
                  <motion.div
                    key={activeTab}
                    id="polaroid-frame"
                    className="bg-[#fcfbf9] text-slate-800 p-3 pb-5 rounded-sm shadow-2xl border border-slate-200 w-full max-w-xs transform hover:rotate-1 transition-transform duration-300"
                    initial={{ opacity: 0, rotate: -2, y: 10 }}
                    animate={{ opacity: 1, rotate: 0, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Polaroid Image Box */}
                    <div className="aspect-square bg-slate-100 overflow-hidden relative border border-slate-200/50 rounded-sm shadow-inner group">
                      <img
                        src={activeTab === 'collage' ? coupleCollageImg : vintageLoveLetterImg}
                        alt={activeTab === 'collage' ? "Our Beautiful Moments Together" : "My Love Letter to You"}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      {/* Glossy sheen */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/10 pointer-events-none" />
                    </div>

                    {/* Polaroid Handwriting Caption */}
                    <div className="text-center mt-3 pt-1 select-none">
                      <span className="font-handwriting text-xl sm:text-2xl text-slate-700 font-bold block">
                        {activeTab === 'collage'
                          ? "Holding you close in my heart, always... ❤️"
                          : "Every word is written just for you, my princess... 🌹"
                        }
                      </span>
                      <span className="font-sans text-[9px] uppercase tracking-widest text-slate-400 font-bold mt-1.5 block">
                        {activeTab === 'collage' ? "July 2026 • Forever Us" : "July 2026 • Sealed with a Kiss"}
                      </span>
                    </div>
                  </motion.div>
                </div>

                <p className="text-[11px] text-pink-200/50 text-center italic font-light font-sans mt-2">
                  "I look at these and thank God for His protection over us. Welcome home, my beauty."
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Grid of Interactive Buttons */}
        <div id="interactive-button-grid" className="w-full flex flex-col gap-3.5 mb-2 relative z-10">
          
          {/* Button 1 */}
          <button
            id="btn-feeling-check"
            onClick={(e) => onBtnClick('feeling', e)}
            className="group relative w-full py-4 px-6 rounded-2xl bg-white/[0.03] hover:bg-white/[0.08] active:bg-white/[0.12] border border-white/10 hover:border-pink-500/20 shadow-md flex items-center justify-between transition-all duration-300 text-[#e0d6cc] font-medium"
          >
            <div className="flex items-center gap-3">
              <span className="text-lg group-hover:scale-125 transition-transform duration-300">😊</span>
              <span className="font-sans text-xs sm:text-sm tracking-widest uppercase text-pink-300">How does it feel to be back?</span>
            </div>
            <ChevronRight className="w-4 h-4 text-pink-300/60 group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Button 2 */}
          <button
            id="btn-love-whisper"
            onClick={(e) => onBtnClick('love', e)}
            className="group relative w-full py-4 px-6 rounded-2xl bg-white/[0.03] hover:bg-white/[0.08] active:bg-white/[0.12] border border-white/10 hover:border-pink-500/20 shadow-md flex items-center justify-between transition-all duration-300 text-[#e0d6cc] font-medium"
          >
            <div className="flex items-center gap-3">
              <span className="text-lg group-hover:scale-125 transition-transform duration-300">💌</span>
              <span className="font-sans text-xs sm:text-sm tracking-widest uppercase text-pink-300">Give Me Some Love</span>
            </div>
            <ChevronRight className="w-4 h-4 text-pink-300/60 group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Button 3 */}
          <button
            id="btn-surprise-note"
            onClick={(e) => onBtnClick('surprise', e)}
            className="group relative w-full py-4 px-6 rounded-2xl bg-white/[0.03] hover:bg-white/[0.08] active:bg-white/[0.12] border border-white/10 hover:border-pink-500/20 shadow-md flex items-center justify-between transition-all duration-300 text-[#e0d6cc] font-medium"
          >
            <div className="flex items-center gap-3">
              <span className="text-lg group-hover:scale-125 transition-transform duration-300">🌹</span>
              <span className="font-sans text-xs sm:text-sm tracking-widest uppercase text-pink-300">Surprise Me</span>
            </div>
            <ChevronRight className="w-4 h-4 text-pink-300/60 group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Button 4 */}
          <button
            id="btn-virtual-hug"
            onClick={(e) => onBtnClick('hug', e)}
            className="group relative w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-pink-900/40 to-purple-900/40 hover:brightness-110 active:scale-[0.99] border border-white/10 shadow-lg flex items-center justify-between transition-all duration-300 text-white font-semibold tracking-wide overflow-hidden"
          >
            <div className="flex items-center gap-3 relative z-10">
              <span className="text-lg animate-pulse">❤️</span>
              <span className="font-sans text-xs sm:text-sm tracking-widest uppercase text-pink-200">Send Me a Virtual Hug</span>
            </div>
            <div className="flex items-center gap-1.5 relative z-10 bg-pink-500/20 px-2.5 py-0.5 rounded-full text-[9px] uppercase font-bold text-pink-300 tracking-wider border border-pink-400/20 animate-bounce">
              Warm!
            </div>
          </button>

          {/* Button 5 - Pop Balloons */}
          <button
            id="btn-pop-balloons"
            onClick={onPopBalloonsClick}
            disabled={totalBalloonsRemaining === 0}
            className={`group relative w-full py-4 px-6 rounded-2xl border transition-all duration-300 flex items-center justify-between font-semibold tracking-wide ${
              totalBalloonsRemaining > 0
                ? 'bg-white/[0.03] border-white/10 hover:bg-white/[0.08] cursor-pointer text-white'
                : 'bg-white/5 border-white/5 text-white/30 cursor-not-allowed'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="text-lg group-hover:animate-bounce">🎈</span>
              <span className="font-sans text-xs sm:text-sm tracking-widest uppercase text-pink-300">Pop the Balloons</span>
            </div>
            {totalBalloonsRemaining > 0 ? (
              <span className="bg-pink-500/20 text-pink-300 px-2.5 py-1 rounded-full text-xs font-mono border border-pink-400/20 flex items-center gap-1">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-pink-500"></span>
                </span>
                {totalBalloonsRemaining} left
              </span>
            ) : (
              <span className="text-xs bg-white/5 text-white/30 px-2.5 py-1 rounded-full border border-white/5">
                All Popped!
              </span>
            )}
          </button>
        </div>
      </motion.div>

      {/* Handwritten Wax-Seal Envelope / Love Note Modal */}
      <AnimatePresence>
        {activeMessage && (
          <div id="love-note-modal" className="fixed inset-0 flex items-center justify-center p-4 z-50 bg-black/45 backdrop-blur-sm">
            
            {/* Click outside container to close */}
            <div className="absolute inset-0" onClick={onCloseMessage} />

            {/* Simulated Handwritten Envelope Paper */}
            <motion.div
              id="envelope-note-card"
              className="relative w-full max-w-md bg-amber-50 rounded-3xl p-6 sm:p-8 shadow-2xl border-2 border-amber-100 z-10 origin-bottom"
              initial={{ opacity: 0, scale: 0.85, rotate: -3, y: 50 }}
              animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, rotate: 3, y: 100 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              {/* Envelope Red Ribbon Accent */}
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center bg-rose-600 text-white rounded-full p-2.5 shadow-lg border-2 border-white select-none z-20">
                <span className="text-xl animate-pulse">💌</span>
              </div>

              {/* Close Button */}
              <button
                id="btn-close-note"
                onClick={onCloseMessage}
                className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-amber-100 text-amber-800 transition-colors cursor-pointer"
                title="Close note"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Letter Heading */}
              <div className="text-center mt-2 mb-4">
                <span className="font-handwriting text-2xl text-rose-600 font-bold tracking-wide">
                  {getCategoryTheme(activeMessage.category)?.title}
                </span>
                <div className="flex items-center justify-center gap-1.5 mt-1.5">
                  <span className="h-[1px] w-8 bg-rose-300"></span>
                  {getCategoryTheme(activeMessage.category)?.icon}
                  <span className="h-[1px] w-8 bg-rose-300"></span>
                </div>
              </div>

              {/* Hand-written Message Content */}
              <div className="bg-amber-100/50 rounded-2xl p-5 sm:p-6 text-center border border-amber-200/60 shadow-inner relative">
                {/* Visual faint notebook lines to add incredible handwriting feel */}
                <div className="absolute inset-0 pointer-events-none opacity-[0.06] bg-[linear-gradient(rgba(0,0,0,1)_1px,transparent_1px)] bg-[size:100%_2rem] top-3" />
                
                <p className="font-handwriting text-2xl sm:text-3xl text-slate-800 leading-relaxed font-semibold relative z-10 italic">
                  "{activeMessage.text}"
                </p>
              </div>

              {/* Signature / Wax stamp layout */}
              <div className="mt-6 flex items-center justify-between px-2">
                <div className="flex flex-col text-left">
                  <span className="font-sans text-[10px] text-amber-800/60 uppercase font-bold tracking-widest">Sent with</span>
                  <span className="font-handwriting text-xl text-rose-600 font-bold">Infinite Love</span>
                </div>
                
                {/* Elegant glowing wax stamp decoration */}
                <motion.div
                  className="w-12 h-12 rounded-full bg-rose-600 border-2 border-rose-500 shadow-md flex items-center justify-center relative select-none"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <span className="text-white text-xs font-serif font-black tracking-tighter">LOVE</span>
                  {/* Outer seal wavy ring */}
                  <div className="absolute inset-[-3px] rounded-full border border-dashed border-rose-400/40 opacity-70 animate-spin" style={{ animationDuration: '20s' }} />
                </motion.div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
