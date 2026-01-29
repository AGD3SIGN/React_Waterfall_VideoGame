import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/motion";
import type { Game } from "@/lib/games";

interface GameDetailProps {
  game: Game;
}

export function GameDetail({ game }: GameDetailProps) {
  return (
    <>
      {/* Cinematic Hero */}
      <section className="relative min-h-screen flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={game.heroImage || `${import.meta.env.BASE_URL}placeholder.svg`}
            alt={game.title}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/50 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pb-20 pt-40">
          <FadeUp>
            <div className="flex items-center gap-4 mb-4">
              <span className="text-primary text-xs uppercase tracking-[0.3em]">
                {game.genre}
              </span>
              <span className="w-px h-4 bg-border" />
              <span className="text-muted-foreground text-xs uppercase tracking-widest">
                {game.year}
              </span>
            </div>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-8xl text-foreground tracking-tight max-w-4xl">
              {game.title}
            </h1>
            <p className="mt-6 text-muted-foreground text-xl leading-relaxed max-w-2xl">
              {game.description}
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-start gap-4">
              <Button
                asChild
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-sm uppercase tracking-widest transition-all duration-500"
              >
                <Link to="/contact">Inquire Now</Link>
              </Button>
              {game.rating && (
                <div className="flex items-center gap-3 px-6 py-4 border border-border rounded-sm">
                  <span className="text-foreground font-serif text-2xl">
                    {game.rating}
                  </span>
                  <span className="text-muted-foreground text-xs uppercase tracking-widest">
                    Critic Score
                  </span>
                </div>
              )}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Awards (if any) */}
      {game.awards && game.awards.length > 0 && (
        <section className="py-12 bg-card border-y border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <StaggerContainer className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
              {game.awards.map((award) => (
                <StaggerItem key={award}>
                  <div className="text-center">
                    <span className="text-foreground text-sm tracking-wide">
                      {award}
                    </span>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>
      )}

      {/* About Section */}
      <section className="py-32 bg-background">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <FadeUp>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
              <div>
                <span className="text-muted-foreground text-xs uppercase tracking-[0.3em]">
                  About the Game
                </span>
                <h2 className="mt-4 font-serif text-3xl md:text-4xl text-foreground tracking-tight">
                  The Experience
                </h2>
              </div>
              <div className="lg:col-span-2">
                <div className="prose prose-invert prose-lg max-w-none">
                  {game.longDescription
                    .split("\n\n")
                    .map((paragraph, index) => (
                      <p
                        key={index}
                        className="text-muted-foreground leading-relaxed mb-6 last:mb-0"
                      >
                        {paragraph}
                      </p>
                    ))}
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 bg-card">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <FadeUp>
            <div className="text-center mb-16">
              <span className="text-muted-foreground text-xs uppercase tracking-[0.3em]">
                What Awaits
              </span>
              <h2 className="mt-4 font-serif text-3xl md:text-4xl text-foreground tracking-tight">
                Key Features
              </h2>
            </div>
          </FadeUp>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {game.features.map((feature, index) => (
              <StaggerItem key={feature}>
                <div className="flex items-start gap-4 p-6 bg-background border border-border rounded-sm group hover:border-primary/30 transition-colors duration-500">
                  <span className="text-primary font-mono text-sm">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-foreground leading-relaxed">
                    {feature}
                  </span>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Platforms */}
      <section className="py-20 bg-background border-t border-border">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <FadeUp>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
              <div>
                <span className="text-muted-foreground text-xs uppercase tracking-[0.3em]">
                  Available On
                </span>
                <div className="mt-4 flex flex-wrap gap-4">
                  {game.platforms.map((platform) => (
                    <span
                      key={platform}
                      className="px-4 py-2 border border-border text-foreground text-sm tracking-wide rounded-sm"
                    >
                      {platform}
                    </span>
                  ))}
                </div>
              </div>
              <Button
                asChild
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-sm uppercase tracking-widest transition-all duration-500"
              >
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Back to Catalogue */}
      <section className="py-16 bg-card border-t border-border">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">
          <Link
            to="/catalogue"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground text-sm uppercase tracking-widest transition-colors duration-300 group"
          >
            <svg
              className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M7 16l-4-4m0 0l4-4m-4 4h18"
              />
            </svg>
            Back to Catalogue
          </Link>
        </div>
      </section>
    </>
  );
}
