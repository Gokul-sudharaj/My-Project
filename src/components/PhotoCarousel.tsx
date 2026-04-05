import { useState, useEffect, useRef } from "react";

import img1 from "../assets/img1.jpg";
import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.jpg";
import img4 from "../assets/img4.jpg";
import img5 from "../assets/img5.jpg";
import img6 from "../assets/img6.jpg";
import img7 from "../assets/img7.jpg";

const photos = [
  { id: 1, image: img1, caption: "From Kalpana Chawla", gradient: "from-primary/40 to-birthday-purple/40" },
  { id: 2, image: img2, caption: "From Sunitha Williams", gradient: "from-birthday-blue/40 to-accent/40" },
  { id: 3, image: img3, caption: "From Ajith Kumar", gradient: "from-birthday-gold/40 to-primary/40" },
  { id: 4, image: img4, caption: "From Joseph Vijay", gradient: "from-birthday-green/40 to-birthday-blue/40" },
  { id: 5, image: img5, caption: "From APJ Abdhul Kalam", gradient: "from-birthday-purple/40 to-primary/40" },
  { id: 6, image: img6, caption: "From Isai Arrakan Sam Vishal", gradient: "from-primary/40 to-birthday-gold/40" },
    { id: 7, image: img7, caption: "From MS Dhoni", gradient: "from-birthday-green/40 to-birthday-blue/40" },
];

const PhotoCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const intervalRef = useRef<ReturnType<typeof setInterval>>();

  useEffect(() => {
    if (!isAutoPlaying) return;

    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % photos.length);
    }, 3000);

    return () => clearInterval(intervalRef.current);
  }, [isAutoPlaying]);

  const goTo = (index: number) => {
    setActiveIndex(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 8000);
  };

  const prev = () => goTo((activeIndex - 1 + photos.length) % photos.length);
  const next = () => goTo((activeIndex + 1) % photos.length);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-20 overflow-hidden">
      
      <h2 className="text-4xl sm:text-5xl mb-4">
        Whishes 🤗✨
      </h2>

      <p className="mb-12 text-lg opacity-70">
        Swipe through 
      </p>

      {/* 3D Carousel */}
      <div className="relative w-full max-w-4xl h-[320px] sm:h-[360px] [perspective:1200px]">
        
        {photos.map((photo, i) => {
          const offset = (i - activeIndex + photos.length) % photos.length;
          const normalizedOffset =
            offset > photos.length / 2 ? offset - photos.length : offset;

          const rotateY = normalizedOffset * 50;
          const translateX = normalizedOffset * 220;
          const translateZ = Math.abs(normalizedOffset) === 0 ? 300 : 100;
          const scale =
            Math.abs(normalizedOffset) === 0
              ? 1
              : 0.75 - Math.abs(normalizedOffset) * 0.05;

          const opacity =
            Math.abs(normalizedOffset) <= 2
              ? 1 - Math.abs(normalizedOffset) * 0.3
              : 0;

          const zIndex = photos.length - Math.abs(normalizedOffset);

          return (
            <div
              key={photo.id}
              onClick={() => goTo(i)}
              className={`absolute left-1/2 top-1/2 w-[240px] sm:w-[280px] h-[260px] sm:h-[300px]
                rounded-2xl border border-border/50 cursor-pointer
                bg-gradient-to-br ${photo.gradient} backdrop-blur-md
                flex flex-col items-center p-4
                transition-all duration-700 ease-out`}
              style={{
                transform: `translate(-50%, -50%) translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                opacity,
                zIndex,
              }}
            >
              
              {/* ✅ FIXED IMAGE (NO FACE CROP) */}
              <div className="w-full h-[160px] bg-black/20 flex items-center justify-center overflow-hidden rounded-xl mb-4">
                <img
                  src={photo.image}
                  alt={photo.caption}
                  className="max-w-full max-h-full object-contain transition-transform duration-500 hover:scale-105"
                />
              </div>

              {/* Caption */}
              <p className="text-center text-sm sm:text-base font-medium">
                {photo.caption}
              </p>

              {/* Index */}
              <div className="absolute bottom-3 right-4 text-xs opacity-40">
                #{photo.id}
              </div>
            </div>
          );
        })}
      </div>

      {/* Controls */}
      <div className="flex items-center gap-6 mt-8">
        
        <button
          onClick={prev}
          className="w-12 h-12 rounded-full bg-white/10 border flex items-center justify-center hover:scale-110 transition"
        >
          ◀
        </button>

        <div className="flex gap-2">
          {photos.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`w-3 h-3 rounded-full transition ${
                i === activeIndex
                  ? "bg-pink-500 scale-125"
                  : "bg-gray-400/50"
              }`}
            />
          ))}
        </div>

        <button
          onClick={next}
          className="w-12 h-12 rounded-full bg-white/10 border flex items-center justify-center hover:scale-110 transition"
        >
          ▶
        </button>
      </div>

      <p className="mt-6 text-sm opacity-50">
        These moments are special 💖
      </p>
    </section>
  );
};

export default PhotoCarousel;