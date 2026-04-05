import { useState } from "react";
import cakeImage from "@/assets/birthday-cake.png";
import confetti from "canvas-confetti";

const CakeSection = () => {
  const [candlesOut, setCandlesOut] = useState(false);
  const [showWish, setShowWish] = useState(false);
  const [cakeCut, setCakeCut] = useState(false);
  const [cutting, setCutting] = useState(false);

  const blowCandles = () => {
    setCandlesOut(true);
    setTimeout(() => setShowWish(true), 800);
  };

  const cutCake = () => {
    setCutting(true);
    setTimeout(() => {
      setCakeCut(true);
      setCutting(false);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.65 },
        colors: ["#e63990", "#f5c542", "#42b8f5"],
      });
    }, 1200);
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-20 relative">
      <h2 className="font-display text-4xl sm:text-5xl glow-gold text-secondary mb-12">
        Time to Cut the Cake! 🎂
      </h2>

      <div className="relative mb-10">
        {/* Candle flames */}
        {!candlesOut && (
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex gap-6 z-10">
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} className="text-2xl animate-candle-flicker" style={{ animationDelay: `${i * 0.1}s` }}>
                🔥
              </span>
            ))}
          </div>
        )}
        {candlesOut && !showWish && (
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex gap-6 z-10">
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} className="text-2xl opacity-30">💨</span>
            ))}
          </div>
        )}

        {/* Knife cutting animation */}
        {cutting && (
          <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
            <div className="text-6xl animate-knife-cut">🔪</div>
          </div>
        )}

        {/* Cake image - splits when cut */}
        <div className="relative">
          {!cakeCut ? (
            <img
              src={cakeImage}
              alt="Birthday cake"
              width={320}
              height={320}
              className="drop-shadow-2xl"
            />
          ) : (
            <div className="flex gap-3 items-end">
              <div className="overflow-hidden w-[150px] h-[320px]">
                <img
                  src={cakeImage}
                  alt="Cake left half"
                  width={320}
                  height={320}
                  className="drop-shadow-2xl -translate-x-1 transition-transform duration-500"
                  style={{ clipPath: "inset(0 50% 0 0)" }}
                />
              </div>
              <div className="text-4xl animate-bounce-in">🍰</div>
              <div className="overflow-hidden w-[150px] h-[320px]">
                <img
                  src={cakeImage}
                  alt="Cake right half"
                  width={320}
                  height={320}
                  className="drop-shadow-2xl translate-x-1 transition-transform duration-500"
                  style={{ clipPath: "inset(0 0 0 50%)", marginLeft: "-170px" }}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Step 1: Blow candles */}
      {!candlesOut && (
        <button
          onClick={blowCandles}
          className="px-8 py-3 rounded-full bg-secondary text-secondary-foreground font-semibold text-lg
            hover:scale-105 transition-all duration-300 cursor-pointer"
        >
          Blow the Candles 💨
        </button>
      )}

      {/* Step 2: Make a wish + cut cake */}
      {showWish && !cakeCut && (
        <div className="animate-bounce-in text-center space-y-6">
          <p className="font-display text-3xl sm:text-4xl text-primary glow-text">
            Make a Wish ❤️👍
          </p>
          <p className="text-foreground/60 text-lg">Close your eyes and wish...</p>
          {!cutting && (
            <button
              onClick={cutCake}
              className="px-8 py-3 rounded-full bg-primary text-primary-foreground font-semibold text-lg
                hover:scale-105 transition-all duration-300 cursor-pointer glow-box mt-4"
            >
              Cut the Cake 🔪👍
            </button>
          )}
        </div>
      )}

      {/* Step 3: Cake is cut */}
      {cakeCut && (
        <div className="animate-bounce-in text-center space-y-3">
          <p className="font-display text-3xl sm:text-4xl text-secondary glow-gold">
            Yummy! 🎉🍰👍
          </p>
          <p className="text-foreground/60 text-lg">The cake has been cut! Enjoy your slice! 👍</p>
        </div>
      )}
    </section>
  );
};

export default CakeSection;
