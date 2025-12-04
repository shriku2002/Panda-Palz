const phases = [
  {
    phase: 1,
    title: "The Awakening",
    subtitle: "Community Building",
    icon: "🌱",
    items: [
      "Launch Twitter & Discord",
      "Build the Panda Palz community",
      "Art reveals & sneak peeks",
      "Whitelist competitions",
    ],
    status: "active",
  },
  {
    phase: 2,
    title: "The Beta",
    subtitle: "Game Testing for Whitelist",
    icon: "🎮",
    items: [
      "Arcade game beta access",
      "Whitelist spots for top stackers",
      "Community tournaments",
      "Final art collection reveal",
    ],
    status: "upcoming",
  },
  {
    phase: 3,
    title: "The Feast",
    subtitle: "Mint & Launch",
    icon: "🎋",
    items: [
      // "Free mint for whitelist holders",
      "Public mint opens",
      "Game goes live with ETH prizes",
      "Holder exclusive rewards",
    ],
    status: "upcoming",
  },
];

const Roadmap = () => {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-sunset-peach/20 via-cream to-sunset-pink/20">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-display font-bold text-secondary mb-4">
            The Menu 📜
          </h2>
          <p className="text-lg text-muted-foreground">
            Our journey from seedling to bamboo forest
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-bamboo-light to-sunset-gold rounded-full transform md:-translate-x-1/2" />

          {/* Phases */}
          <div className="space-y-12">
            {phases.map((phase, index) => (
              <div
                key={phase.phase}
                className={`relative flex flex-col md:flex-row items-start md:items-center gap-6 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-8 md:left-1/2 w-6 h-6 bg-primary rounded-full border-4 border-cream transform -translate-x-1/2 z-10 shadow-lg">
                  {phase.status === "active" && (
                    <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-50" />
                  )}
                </div>

                {/* Content Card */}
                <div
                  className={`ml-16 md:ml-0 md:w-5/12 ${
                    index % 2 === 0 ? "md:pr-12" : "md:pl-12"
                  }`}
                >
                  <div
                    className={`card-zen p-6 md:p-8 transition-all duration-300 hover:scale-[1.02] ${
                      phase.status === "active"
                        ? "border-sunset-gold/50 shadow-sunset-gold/20 shadow-2xl"
                        : "opacity-80 hover:opacity-100"
                    }`}
                  >
                    {/* Phase header */}
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-4xl">{phase.icon}</span>
                      <div>
                        <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                          Phase {phase.phase}
                        </span>
                        <h3 className="text-xl md:text-2xl font-display font-bold text-secondary">
                          {phase.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {phase.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* Items list */}
                    <ul className="space-y-2">
                      {phase.items.map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-sm text-foreground/80"
                        >
                          <span className="text-primary mt-0.5">✓</span>
                          {item}
                        </li>
                      ))}
                    </ul>

                    {/* Status badge */}
                    {phase.status === "active" && (
                      <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 bg-sunset-gold/20 rounded-full">
                        <span className="w-2 h-2 bg-sunset-gold rounded-full animate-pulse" />
                        <span className="text-xs font-semibold text-secondary">
                          In Progress
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block md:w-5/12" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Roadmap;
