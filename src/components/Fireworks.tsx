import { useEffect, useRef } from "react";

const COLORS = ["#e63990", "#f5c542", "#42b8f5", "#a855f7", "#34d399", "#ff6b6b", "#ffd93d"];

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  alpha: number;
  size: number;
  decay: number;
}

interface Firework {
  x: number;
  y: number;
  vy: number;
  targetY: number;
  color: string;
  exploded: boolean;
  particles: Particle[];
}

const Fireworks = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    let animId: number;
    let fireworks: Firework[] = [];
    let frameCount = 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };
    resize();
    window.addEventListener("resize", resize);

    const spawn = () => {
      const x = Math.random() * canvas.offsetWidth;
      fireworks.push({
        x,
        y: canvas.offsetHeight,
        vy: -(8 + Math.random() * 4),
        targetY: 80 + Math.random() * (canvas.offsetHeight * 0.4),
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        exploded: false,
        particles: [],
      });
    };

    const explode = (fw: Firework) => {
      fw.exploded = true;
      const count = 60 + Math.floor(Math.random() * 40);
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count;
        const speed = 2 + Math.random() * 4;
        fw.particles.push({
          x: fw.x,
          y: fw.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color: fw.color,
          alpha: 1,
          size: 2 + Math.random() * 2,
          decay: 0.012 + Math.random() * 0.015,
        });
      }
    };

    const loop = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.15)";
      ctx.fillRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);

      frameCount++;
      if (frameCount % 40 === 0) spawn();
      if (frameCount % 60 === 0) spawn();

      fireworks = fireworks.filter((fw) => {
        if (!fw.exploded) {
          fw.y += fw.vy;
          ctx.beginPath();
          ctx.arc(fw.x, fw.y, 3, 0, Math.PI * 2);
          ctx.fillStyle = fw.color;
          ctx.fill();
          if (fw.y <= fw.targetY) explode(fw);
          return true;
        }

        fw.particles = fw.particles.filter((p) => {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.05;
          p.alpha -= p.decay;
          if (p.alpha <= 0) return false;
          ctx.globalAlpha = p.alpha;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();
          ctx.globalAlpha = 1;
          return true;
        });

        return fw.particles.length > 0;
      });

      animId = requestAnimationFrame(loop);
    };

    loop();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 py-20">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full z-0"
      />
      <div className="relative z-10 text-center space-y-6 animate-bounce-in">
        <div className="text-7xl">🎆✨🎆</div>
        <h2 className="font-display text-4xl sm:text-6xl text-secondary glow-gold">
          Happy Birthday! 🎂
        </h2>
        <p className="text-foreground/80 text-xl font-body max-w-md mx-auto">
          May this year bring you all the happiness and love you deserve! 💖
        </p>
        <div className="flex gap-4 justify-center text-5xl">
          <span>🎉</span><span>🥳</span><span>🎊</span><span>💫</span>
        </div>
      </div>
    </section>
  );
};

export default Fireworks;
