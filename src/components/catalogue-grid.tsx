import { Link } from "react-router-dom";
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/motion";

const games = [
  {
    id: "echoes-of-eternity",
    title: "Echoes of Eternity",
    genre: "Action RPG",
    year: "2020",
    image: "/images/game-1.jpg",
    description:
      "A sweeping journey through time and memory, where every choice echoes across millennia.",
  },
  {
    id: "silent-meridian",
    title: "Silent Meridian",
    genre: "Atmospheric Horror",
    year: "2022",
    image: "/images/game-2.jpg",
    description:
      "In the space between heartbeats, terror finds its home. Where silence speaks louder than screams.",
  },
  {
    id: "crimson-dawn",
    title: "Crimson Dawn",
    genre: "Open World Adventure",
    year: "2024",
    image: "/images/game-3.jpg",
    description:
      "From the ashes of the old world, a new day rises. Explore, survive, and rebuild.",
  },
  {
    id: "void-walker",
    title: "Void Walker",
    genre: "Sci-Fi Exploration",
    year: "Coming 2026",
    image: "/images/game-4.jpg",
    description:
      "Beyond the edge of known space lies something waiting. Something ancient. Something alive.",
  },
];

export function CatalogueGrid() {
  return (
    <section className="pt-40 pb-32 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <FadeUp>
          <div className="mb-20">
            <span className="text-muted-foreground text-xs uppercase tracking-[0.3em]">
              Our Collection
            </span>
            <h1 className="mt-4 font-serif text-5xl md:text-6xl lg:text-7xl text-foreground tracking-tight">
              Catalogue
            </h1>
            <p className="mt-6 text-muted-foreground text-lg leading-relaxed max-w-2xl">
              Each title represents our commitment to atmosphere, narrative, and
              craftsmanship. Explore our collection of immersive experiences.
            </p>
          </div>
        </FadeUp>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {games.map((game) => (
            <StaggerItem key={game.id}>
              <Link to={`/catalogue/${game.id}`} className="group block">
                <div className="relative aspect-[16/10] overflow-hidden rounded-sm bg-card">
                  <img
                    src={game.image || "/placeholder.svg"}
                    alt={game.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500" />

                  {/* Year badge */}
                  <div className="absolute top-4 right-4 px-3 py-1 bg-background/80 backdrop-blur-sm rounded-sm">
                    <span className="text-foreground text-xs font-mono">
                      {game.year}
                    </span>
                  </div>
                </div>

                <div className="mt-6">
                  <div className="flex items-center justify-between">
                    <span className="text-primary text-xs uppercase tracking-widest">
                      {game.genre}
                    </span>
                    <svg
                      className="w-5 h-5 text-muted-foreground opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </div>
                  <h2 className="mt-2 font-serif text-2xl lg:text-3xl text-foreground tracking-tight group-hover:text-primary transition-colors duration-500">
                    {game.title}
                  </h2>
                  <p className="mt-3 text-muted-foreground leading-relaxed">
                    {game.description}
                  </p>

                  {/* Accent line */}
                  <div className="mt-4 w-0 group-hover:w-20 h-px bg-primary transition-all duration-700" />
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
