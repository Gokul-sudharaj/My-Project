const memories = [
  { caption: "Best memories with you 😄", emoji: "📸", color: "from-primary/30 to-birthday-purple/30" },
  { caption: "Crazy moments 😂", emoji: "🤪", color: "from-birthday-blue/30 to-accent/30" },
  { caption: "Unforgettable days ❤️", emoji: "💝", color: "from-birthday-gold/30 to-primary/30" },
  { caption: "Adventures together 🌟", emoji: "🏔️", color: "from-birthday-green/30 to-birthday-blue/30" },
  { caption: "Late night talks 🌙", emoji: "🌙", color: "from-birthday-purple/30 to-primary/30" },
  { caption: "Laughs that never end 😆", emoji: "😆", color: "from-primary/30 to-birthday-gold/30" },
];

const MemoryGallery = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-20">
      <h2 className="font-display text-4xl sm:text-5xl text-accent glow-text mb-4">
       Whishes
      </h2>
      <p className="text-foreground/60 mb-12 text-lg">Hover to relive the moments</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl w-full">
        {memories.map((mem, i) => (
          <div
            key={i}
            className={`group relative bg-gradient-to-br ${mem.color} rounded-xl border border-border/50 p-8 
              min-h-[200px] flex flex-col items-center justify-center text-center
              hover:scale-105 hover:border-primary/50 hover:glow-box
              transition-all duration-500 cursor-pointer`}
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            <span className="text-5xl mb-4 group-hover:scale-125 transition-transform duration-300">
              {mem.emoji}
            </span>
            <p className="font-body font-medium text-foreground text-lg opacity-70 group-hover:opacity-100 transition-opacity duration-300">
              {mem.caption}
            </p>
            {/* Polaroid-style frame accent */}
            <div className="absolute bottom-2 right-3 text-xs text-foreground/30 font-body">
              #{i + 1}
            </div>
          </div>
        ))}
      </div>

      <p className="mt-8 text-foreground/40 text-sm">Add your own photos to make it personal 📷</p>
    </section>
  );
};

export default MemoryGallery;