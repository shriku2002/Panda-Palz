import pandaArtwork from "@/assets/panda-artwork.png";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-sunset-pink/40 via-sunset-peach/30 to-background -z-20" />

      {/* Sparkle effects */}
      <div className="absolute top-20 left-1/4 w-2 h-2 bg-sunset-gold rounded-full animate-twinkle z-10" />
      <div
        className="absolute top-32 right-1/3 w-1.5 h-1.5 bg-cream-light rounded-full animate-twinkle z-10"
        style={{ animationDelay: "1s" }}
      />
      <div
        className="absolute top-40 left-1/3 w-1 h-1 bg-sunset-peach rounded-full animate-twinkle z-10"
        style={{ animationDelay: "2s" }}
      />
      <div
        className="absolute top-24 right-1/4 w-2 h-2 bg-cream rounded-full animate-twinkle z-10"
        style={{ animationDelay: "0.5s" }}
      />
      <div
        className="absolute top-48 left-1/2 w-1.5 h-1.5 bg-sunset-gold rounded-full animate-twinkle z-10"
        style={{ animationDelay: "1.5s" }}
      />

      {/* Header Content */}
      <div className="text-center z-10 pt-12 md:pt-16 px-4">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-secondary animate-bounce-soft">
          The Grove is Open. 🎋
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground font-semibold">
          3,333 Pandas Stacking on Ethereum.
        </p>
      </div>

      {/* Artwork Container */}
      <div className="flex-1 relative mt-6 md:mt-8">
        <div className="absolute inset-0 flex items-end justify-center">
          <img
            src={pandaArtwork}
            alt="Panda sleeping peacefully in a bamboo forest at sunset"
            className="w-full max-w-6xl h-auto object-contain animate-glow rounded-t-3xl shadow-2xl"
          />
        </div>
      </div>

      {/* Bottom content overlay */}
      <div className="absolute bottom-0 left-0 right-0 z-10 text-center px-4 pb-6 bg-gradient-to-t from-background via-background/80 to-transparent pt-20">
        {/* CTA Button */}
        <a
          href="https://x.com/ThePandaPalz"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-wooden inline-block text-lg md:text-xl mb-6"
        >
          🐼 Join the Pile
        </a>

        {/* Scroll indicator */}
        <div className="animate-bounce">
          <span className="text-muted-foreground text-sm">
            Scroll to explore
          </span>
          <div className="mt-1 text-xl">👇</div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
