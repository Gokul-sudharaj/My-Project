import { useState, useRef, useCallback } from "react";
import FloatingEmojis from "@/components/FloatingEmojis";
import HeroSection from "@/components/HeroSection";
import CakeSection from "@/components/CakeSection";
import PhotoCarousel from "@/components/PhotoCarousel";
import SecretMessage from "@/components/SecretMessage";
import FunSection from "@/components/FunSection";
import Fireworks from "@/components/Fireworks";

const MUSIC_URL = "/music/Gopu.mpeg";

const Index = () => {
  const [started, setStarted] = useState(false);
  const [muted, setMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleStart = useCallback(() => {
    setStarted(true);
    // Start music
    if (!audioRef.current) {
      audioRef.current = new Audio(MUSIC_URL);
      audioRef.current.loop = true;
      audioRef.current.volume = 0.4;
    }
    audioRef.current.play().catch(() => {});
  }, []);

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !audioRef.current.muted;
      setMuted(!muted);
    }
  };

  return (
    <div className="relative overflow-hidden">
      <FloatingEmojis />

      {/* Mute/Unmute toggle */}
      {started && (
        <button
          onClick={toggleMute}
          className="fixed top-4 right-4 z-50 w-12 h-12 rounded-full bg-card/80 backdrop-blur-sm
            border border-border flex items-center justify-center text-xl
            hover:scale-110 transition-all duration-200 cursor-pointer"
          aria-label={muted ? "Unmute" : "Mute"}
        >
          {muted ? "🔇" : "🎵"}
        </button>
      )}

      <div className="relative z-10">
        <HeroSection onStart={handleStart} />

        {started && (
          <div className="animate-fade-in">
            <CakeSection />
            <PhotoCarousel />
            <SecretMessage />
            <FunSection />
            <Fireworks />

            {/* Footer */}
            <footer className="text-center py-12 text-foreground/40 font-body text-sm">
              <p>Made with ❤️ just for you</p>
              <p className="mt-1">Happy Birthday! 🎂🎉</p>
            </footer>
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;
