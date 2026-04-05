import { useState, useEffect } from "react";

const fullMessage = `Vaazhratha vida saaguradhuku
adhigam dhairiyam venum
Saagave dhairiyam Iruku vaazha
mudiyadhaa

😂😂
            -Gopika Velayudham✨`;

const SecretMessage = () => {
  const [opened, setOpened] = useState(false);
  const [displayedText, setDisplayedText] = useState("");
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    if (!opened) return;
    if (charIndex < fullMessage.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(fullMessage.slice(0, charIndex + 1));
        setCharIndex(charIndex + 1);
      }, 30);
      return () => clearTimeout(timeout);
    }
  }, [opened, charIndex]);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-20">
      <h2 className="font-display text-4xl sm:text-5xl text-secondary glow-gold mb-12">
        A Secret Message 💌
      </h2>

      {!opened ? (
        <button
          onClick={() => setOpened(true)}
          className="group relative px-12 py-6 rounded-2xl bg-card border-2 border-primary/40
            hover:border-primary hover:glow-box transition-all duration-500 cursor-pointer"
        >
          <span className="text-6xl group-hover:scale-110 inline-block transition-transform duration-300">📩</span>
          <p className="mt-3 text-foreground/70 font-body text-lg">Open your gift 🎁</p>
        </button>
      ) : (
        <div className="max-w-2xl w-full bg-card/80 backdrop-blur-sm rounded-2xl border border-primary/30 p-8 sm:p-12 glow-box animate-bounce-in">
          <div className="text-4xl mb-6 text-center">💌</div>
          <p className="font-body text-foreground/90 text-lg leading-relaxed whitespace-pre-line min-h-[200px]">
            {displayedText}
            {charIndex < fullMessage.length && (
              <span className="inline-block w-0.5 h-5 bg-primary ml-1 animate-pulse" />
            )}
          </p>
        </div>
      )}
    </section>
  );
};

export default SecretMessage;
