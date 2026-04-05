import { useState, useEffect, useRef, useCallback } from "react";
import confetti from "canvas-confetti";

interface Heart {
  id: number;
  x: number;
  y: number;
  size: number;
  emoji: string;
}

const EMOJIS = ["🤗", "👍", "🤗", "👍", "🤗", "👍", "🤗", "👍"];
const GOAL = 20;

const FunSection = () => {
  const [score, setScore] = useState(0);
  const [hearts, setHearts] = useState<Heart[]>([]);
  const [showSurprise, setShowSurprise] = useState(false);
  const [timeLeft, setTimeLeft] = useState(15);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const areaRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(0);

  const spawnHeart = useCallback(() => {
    if (!areaRef.current) return;
    const rect = areaRef.current.getBoundingClientRect();
    const heart: Heart = {
      id: nextId.current++,
      x: Math.random() * (rect.width - 60),
      y: Math.random() * (rect.height - 60),
      size: 28 + Math.random() * 20,
      emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
    };
    setHearts((prev) => [...prev.slice(-8), heart]);
  }, []);

  const startGame = () => {
    setGameStarted(true);
    setScore(0);
    setTimeLeft(15);
    setGameOver(false);
    setShowSurprise(false);
    setHearts([]);
  };

  // Spawn hearts
  useEffect(() => {
    if (!gameStarted || gameOver) return;
    const interval = setInterval(spawnHeart, 600);
    spawnHeart();
    return () => clearInterval(interval);
  }, [gameStarted, gameOver, spawnHeart]);

  // Timer
  useEffect(() => {
    if (!gameStarted || gameOver) return;
    if (timeLeft <= 0) {
      setGameOver(true);
      if (score >= GOAL) {
        setShowSurprise(true);
        const duration = 3000;
        const end = Date.now() + duration;
        const interval = setInterval(() => {
          if (Date.now() > end) return clearInterval(interval);
          confetti({
            particleCount: 50,
            startVelocity: 30,
            spread: 360,
            origin: { x: Math.random(), y: Math.random() * 0.5 },
            colors: ["#e63990", "#f5c542", "#42b8f5", "#a855f7", "#34d399"],
          });
        }, 150);
      }
      return;
    }
    const t = setTimeout(() => setTimeLeft((p) => p - 1), 1000);
    return () => clearTimeout(t);
  }, [gameStarted, gameOver, timeLeft, score]);

  const clickHeart = (id: number) => {
    setHearts((prev) => prev.filter((h) => h.id !== id));
    setScore((p) => p + 1);
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-20">
      <h2 className="font-display text-4xl sm:text-5xl text-birthday-green glow-text mb-8">
        Fun Zone 🎮
      </h2>

      {!gameStarted && !showSurprise && (
        <div className="text-center space-y-6 animate-bounce-in">
          <p className="text-foreground/70 text-xl font-body">
            Catch {GOAL} hearts in 15 seconds! 💕
          </p>
          <button
            onClick={startGame}
            className="px-10 py-4 rounded-full bg-gradient-to-br from-primary to-birthday-purple
              text-primary-foreground text-xl font-semibold hover:scale-110 active:scale-95
              transition-all duration-200 glow-box cursor-pointer"
          >
            Start Game 🎮
          </button>
        </div>
      )}

      {gameStarted && !gameOver && (
        <div className="w-full max-w-lg space-y-4">
          <div className="flex justify-between items-center text-lg font-body">
            <span className="text-primary font-semibold">Score: {score}/{GOAL} 💖</span>
            <span className={`font-semibold ${timeLeft <= 5 ? "text-red-400 animate-pulse" : "text-foreground/70"}`}>
              ⏱️ {timeLeft}s
            </span>
          </div>
          {/* Progress bar */}
          <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary to-birthday-purple rounded-full transition-all duration-300"
              style={{ width: `${Math.min((score / GOAL) * 100, 100)}%` }}
            />
          </div>
          {/* Game area */}
          <div
            ref={areaRef}
            className="relative w-full h-[300px] sm:h-[350px] bg-card/50 rounded-2xl border border-border/50 overflow-hidden select-none"
          >
            {hearts.map((h) => (
              <button
                key={h.id}
                onClick={() => clickHeart(h.id)}
                className="absolute transition-all duration-200 hover:scale-125 active:scale-90 cursor-pointer animate-bounce-in"
                style={{ left: h.x, top: h.y, fontSize: h.size }}
              >
                {h.emoji}
              </button>
            ))}
          </div>
        </div>
      )}

      {gameOver && !showSurprise && (
        <div className="animate-bounce-in text-center space-y-6">
          <div className="text-6xl">😅</div>
          <h3 className="font-display text-3xl text-foreground/80">
            You got {score}/{GOAL}!
          </h3>
          <p className="text-foreground/60 font-body text-lg">Almost there! Try again 💪</p>
          <button
            onClick={startGame}
            className="px-8 py-3 rounded-full bg-primary text-primary-foreground font-semibold text-lg
              hover:scale-105 transition-all duration-300 cursor-pointer"
          >
            Try Again 🔄
          </button>
        </div>
      )}

      {showSurprise && (
        <div className="animate-bounce-in text-center space-y-6">
          <div className="text-7xl">🎉🎆🎉</div>
          <h3 className="font-display text-3xl sm:text-4xl text-primary glow-text">
            You are the best friend ever, Gopika! 💙
          </h3>
          <p className="text-foreground/70 text-xl font-body">
            Thank you for being YOU! 🥳
          </p>
          <div className="flex gap-3 justify-center text-4xl">
            <span className="animate-bounce" style={{ animationDelay: "0s" }}>🎈</span>
            <span className="animate-bounce" style={{ animationDelay: "0.1s" }}>🎂</span>
            <span className="animate-bounce" style={{ animationDelay: "0.2s" }}>🎁</span>
            <span className="animate-bounce" style={{ animationDelay: "0.3s" }}>🥳</span>
            <span className="animate-bounce" style={{ animationDelay: "0.4s" }}>💖</span>
          </div>
        </div>
      )}
    </section>
  );
};

export default FunSection;
