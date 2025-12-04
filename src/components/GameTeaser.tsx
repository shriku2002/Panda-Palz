const gameItems = [
  { size: 1, name: "Blueberry", emoji: "🫐", color: "bg-berry/20 border-berry/40" },
  { size: 2, name: "Cherry", emoji: "🍒", color: "bg-cherry/20 border-cherry/40" },
  { size: 3, name: "Lime", emoji: "🍋‍🟩", color: "bg-lime/20 border-lime/40" },
  { size: 4, name: "Lychee", emoji: "🧅", color: "bg-peach/20 border-peach/40" },
  { size: 5, name: "Dumpling", emoji: "🥟", color: "bg-cream/60 border-wood/30" },
  { size: 6, name: "Rice Ball", emoji: "🍙", color: "bg-cream-light/80 border-muted/40" },
  { size: 7, name: "Orange", emoji: "🍊", color: "bg-orange/20 border-orange/40" },
  { size: 8, name: "Peach", emoji: "🍑", color: "bg-peach/30 border-peach/50" },
  { size: 9, name: "Coconut", emoji: "🥥", color: "bg-wood/10 border-wood/30" },
  { size: 10, name: "Melon", emoji: "🍈", color: "bg-melon/30 border-melon/50" },
  { size: 11, name: "Golden Bamboo", emoji: "🎋", color: "bg-golden/20 border-golden/50" },
  { size: 12, name: "Panda Head", emoji: "🐼", color: "bg-cream-light border-secondary/30" },
];

const GameTeaser = () => {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-background via-cream to-sunset-peach/20">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-6xl font-display font-bold text-secondary mb-4">
            Stack. Merge. Feast. 🍜
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            The official Panda Palz arcade game is coming. Test your physics. Hit the high score. Win ETH.
          </p>
        </div>

        {/* Game Items Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 md:gap-4 mb-12">
          {gameItems.map((item) => (
            <div
              key={item.size}
              className={`game-item ${item.color} group`}
            >
              <span className="text-3xl md:text-4xl mb-2 group-hover:scale-125 transition-transform duration-300">
                {item.emoji}
              </span>
              <span className="text-xs md:text-sm font-display font-semibold text-secondary/80">
                {item.name}
              </span>
              <span className="text-xs text-muted-foreground mt-1">
                Size {item.size}
              </span>
            </div>
          ))}
        </div>

        {/* Game Preview Box */}
        <div className="card-zen p-8 md:p-12 text-center max-w-3xl mx-auto bg-gradient-to-br from-card to-sunset-peach/10">
          <div className="text-6xl mb-4">🎮</div>
          <h3 className="text-2xl md:text-3xl font-display font-bold text-secondary mb-4">
            Coming Soon to the Grove
          </h3>
          <p className="text-muted-foreground mb-6">
            Drop items, stack them high, and watch them merge into bigger rewards. 
            The higher you stack, the more you earn. Simple physics, endless fun.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <span className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold">
              🏆 Leaderboards
            </span>
            <span className="px-4 py-2 bg-sunset-gold/30 text-accent-foreground rounded-full text-sm font-semibold">
              💰 ETH Prizes
            </span>
            <span className="px-4 py-2 bg-sunset-peach/30 text-accent-foreground rounded-full text-sm font-semibold">
              🎁 NFT Rewards
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GameTeaser;
