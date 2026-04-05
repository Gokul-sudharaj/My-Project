import { useState, useEffect } from "react";
import confetti from "canvas-confetti";

interface HeroSectionProps {
  onStart: () => void;
}

// Gopika's birthday — adjust the date as needed (April 5, 2006 → turning 20)
const BIRTHDAY = new Date("2006-04-05T00:00:00");

const calcAge = () => {
  const now = new Date();
  const diff = now.getTime() - BIRTHDAY.getTime();
  const totalSeconds = Math.floor(diff / 1000);
  const years = now.getFullYear() - BIRTHDAY.getFullYear();
  const months = years * 12 + (now.getMonth() - BIRTHDAY.getMonth());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor(diff / (1000 * 60));
  const seconds = totalSeconds;
  return { years, months, days, hours, minutes, seconds };
};

const sparkles = ["✨", "⭐", "💫", "🌟"];

const HeroSection = ({ onStart }: HeroSectionProps) => {
  const [clicked, setClicked] = useState(false);
  const [age, setAge] = useState(calcAge);

  useEffect(() => {
    const id = setInterval(() => setAge(calcAge()), 1000);
    return () => clearInterval(id);
  }, []);

  const handleClick = () => {
    setClicked(true);
    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.6 },
      colors: ["#e63990", "#f5c542", "#42b8f5", "#a855f7", "#34d399"],
    });
    setTimeout(() => {
      confetti({ particleCount: 80, angle: 60, spread: 55, origin: { x: 0 } });
      confetti({ particleCount: 80, angle: 120, spread: 55, origin: { x: 1 } });
    }, 300);
    setTimeout(onStart, 1200);
  };

  const units = [
    { label: "Years", value: age.years },
    { label: "Months", value: age.months },
    { label: "Days", value: age.days },
    { label: "Hours", value: age.hours },
    { label: "Minutes", value: age.minutes },
    { label: "Seconds", value: age.seconds },
  ];

  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative px-4">
      {/* Balloon decorations */}
      <div className="absolute top-10 left-10 text-6xl animate-sway" style={{ animationDelay: "0s" }}>🎈</div>
      <div className="absolute top-20 right-16 text-5xl animate-sway" style={{ animationDelay: "0.5s" }}>🎈</div>
      <div className="absolute top-8 left-1/3 text-7xl animate-sway" style={{ animationDelay: "1s" }}>🎈</div>
      <div className="absolute top-16 right-1/3 text-6xl animate-sway" style={{ animationDelay: "1.5s" }}>🎈</div>

      {/* Floating sparkles */}
      {sparkles.map((s, i) => (
        <div
          key={i}
          className="absolute text-3xl animate-pulse-glow pointer-events-none"
          style={{
            top: `${15 + i * 18}%`,
            left: `${10 + i * 22}%`,
            animationDelay: `${i * 0.4}s`,
          }}
        >
          {s}
        </div>
      ))}

      <div className="text-center space-y-8">
        <div className="text-6xl sm:text-8xl mb-4">🎉</div>
        <h1 className="font-display text-5xl sm:text-7xl md:text-8xl glow-text text-primary leading-tight">
          Happy Birthday!
        </h1>
        <p className="text-2xl sm:text-3xl font-body font-light text-foreground/80">
          🎂 Gopika Velayudham 🎂
        </p>

        {/* Age showcase */}
        <div className="relative inline-block">
          <span className="font-display text-7xl sm:text-9xl glow-gold text-secondary">
            {age.years}
          </span>
          <span className="absolute -top-2 -right-6 text-2xl animate-pulse-glow">✨</span>
          <span className="absolute -bottom-1 -left-5 text-xl animate-pulse-glow" style={{ animationDelay: "0.5s" }}>🌟</span>
        </div>

        {/* Live countdown units */}
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6 sm:gap-3 w-full max-w-5xl mx-auto px-4">
          {units.map((u) => (
            <div
              key={u.label}
              className="bg-card/60 backdrop-blur-sm border border-border/50 rounded-xl py-3 px-2 text-center"
            >
              <div className="font-body text-xs sm:text-sm font-bold text-primary tabular-nums">
                {u.value.toLocaleString()}
              </div>
              <div className="text-[8px] sm:text-xs text-muted-foreground uppercase tracking-wider">
                {u.label}
              </div>
            </div>
          ))}
        </div>

        {!clicked && (
          <button
            onClick={handleClick}
            className="mt-8 px-10 py-4 rounded-full bg-primary text-primary-foreground font-semibold text-xl 
              glow-box hover:scale-110 transition-all duration-300 animate-pulse-glow cursor-pointer"
          >
            Start Surprise 🎉
          </button>
        )}

        {clicked && (
          <div className="text-4xl animate-bounce-in">🎊🎊🎊</div>
        )}
      </div>
    </section>
  );
};

export default HeroSection;
