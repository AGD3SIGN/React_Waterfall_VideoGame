import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/motion";

const games = [
  {
    id: "echoes-of-eternity",
    title: "Echoes of Eternity",
    genre: "Action RPG",
    image: "/images/game-1.jpg",
    description: "A sweeping journey through time and memory",
  },
  {
    id: "silent-meridian",
    title: "Silent Meridian",
    genre: "Atmospheric Horror",
    image: "/images/game-2.jpg",
    description: "Where silence speaks louder than screams",
  },
  {
    id: "crimson-dawn",
    title: "Crimson Dawn",
    genre: "Open World Adventure",
    image: "/images/game-3.jpg",
    description: "A new day rises from the ashes",
  },
];

export function CataloguePreview() {
  return (
    <section className="py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <FadeUp>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
            <div>
              <span className="text-muted-foreground text-xs uppercase tracking-[0.3em]">
                Featured Titles
              </span>
              <h2 className="mt-4 font-serif text-4xl md:text-5xl text-foreground tracking-tight">
                Our Collection
              </h2>
            </div>
            <Button
              asChild
              variant="ghost"
              className="text-muted-foreground hover:text-foreground hover:bg-transparent text-sm uppercase tracking-widest w-fit group"
            >
              <Link to="/catalogue" className="flex items-center gap-2">
                View All
                <svg
                  className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1"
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
              </Link>
            </Button>
          </div>
        </FadeUp>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {games.map((game) => (
            <StaggerItem key={game.id}>
              <Link
                to={`/catalogue/${game.id}`}
                className="group block relative aspect-[3/4] overflow-hidden rounded-sm bg-card"
              >
                <img
                  src={
                    game.image
                      ? `${import.meta.env.BASE_URL}${game.image.slice(1)}`
                      : `${import.meta.env.BASE_URL}placeholder.svg`
                  }
                  alt={game.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

                {/* Content */}
                <div className="absolute inset-0 p-6 lg:p-8 flex flex-col justify-end">
                  <span className="text-primary text-xs uppercase tracking-widest mb-2">
                    {game.genre}
                  </span>
                  <h3 className="font-serif text-2xl lg:text-3xl text-foreground tracking-tight">
                    {game.title}
                  </h3>
                  <p className="mt-2 text-muted-foreground text-sm opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                    {game.description}
                  </p>

                  {/* Accent line */}
                  <div className="mt-4 w-0 group-hover:w-12 h-px bg-primary transition-all duration-700" />
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
