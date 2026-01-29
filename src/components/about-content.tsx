import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/motion";

const stats = [
  { value: "2018", label: "Founded" },
  { value: "45+", label: "Team Members" },
  { value: "12", label: "Awards" },
  { value: "3M+", label: "Players Worldwide" },
];

const timeline = [
  {
    year: "2018",
    title: "The Beginning",
    description:
      "A small team of passionate developers united by a shared vision: to create games that prioritize atmosphere and emotion over convention.",
  },
  {
    year: "2020",
    title: "First Release",
    description:
      "Echoes of Eternity launched to critical acclaim, establishing our philosophy of immersive storytelling and meticulous craftsmanship.",
  },
  {
    year: "2022",
    title: "Growing Together",
    description:
      "Our team expanded globally while maintaining the intimate, collaborative culture that defines our creative process.",
  },
  {
    year: "2025",
    title: "New Horizons",
    description:
      "With three titles in development, we continue pushing boundaries while staying true to our founding principles.",
  },
];

export function AboutContent() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={`${import.meta.env.BASE_URL}images/about-hero.jpg`}
            alt="Waterfall studio"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/20" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pb-20 pt-40">
          <FadeUp>
            <span className="text-primary text-xs uppercase tracking-[0.3em]">
              Our Story
            </span>
            <h1 className="mt-4 font-serif text-5xl md:text-6xl lg:text-7xl text-foreground tracking-tight max-w-4xl text-balance">
              Crafting Worlds That Stay With You
            </h1>
          </FadeUp>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
            {stats.map((stat) => (
              <StaggerItem key={stat.label} className="text-center">
                <div className="font-serif text-4xl md:text-5xl text-foreground tracking-tight">
                  {stat.value}
                </div>
                <div className="mt-2 text-muted-foreground text-sm uppercase tracking-widest">
                  {stat.label}
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <FadeUp>
              <div>
                <span className="text-muted-foreground text-xs uppercase tracking-[0.3em]">
                  Our Philosophy
                </span>
                <h2 className="mt-4 font-serif text-4xl md:text-5xl text-foreground tracking-tight">
                  Every Detail Matters
                </h2>
                <div className="mt-8 space-y-6 text-muted-foreground leading-relaxed">
                  <p>
                    At Waterfall, we believe games are more than entertainment.
                    They are experiences that can move, inspire, and transform.
                    Every pixel, every note of music, every line of dialogue is
                    an opportunity to create something meaningful.
                  </p>
                  <p>
                    We do not chase trends or compromise our vision for mass
                    appeal. Instead, we focus on craftsmanship, on the subtle
                    details that elevate a good game into an unforgettable
                    journey.
                  </p>
                  <p>
                    Our games are for those who appreciate atmosphere, who value
                    narrative depth, who seek experiences that linger long after
                    the credits roll.
                  </p>
                </div>
              </div>
            </FadeUp>

            <FadeUp delay={0.2}>
              <div className="relative aspect-[4/5] rounded-sm overflow-hidden">
                <img
                  src={`${import.meta.env.BASE_URL}images/about-team.jpg`}
                  alt="Waterfall team at work"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-32 bg-card">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <FadeUp>
            <div className="text-center mb-20">
              <span className="text-muted-foreground text-xs uppercase tracking-[0.3em]">
                Our Journey
              </span>
              <h2 className="mt-4 font-serif text-4xl md:text-5xl text-foreground tracking-tight">
                Milestones
              </h2>
            </div>
          </FadeUp>

          <StaggerContainer className="space-y-16">
            {timeline.map((item, index) => (
              <StaggerItem key={item.year}>
                <div
                  className={`flex flex-col md:flex-row gap-8 ${index % 2 === 1 ? "md:flex-row-reverse" : ""}`}
                >
                  <div className="md:w-1/4">
                    <span className="font-serif text-5xl text-primary/30">
                      {item.year}
                    </span>
                  </div>
                  <div className="md:w-3/4">
                    <h3 className="font-serif text-2xl text-foreground tracking-tight">
                      {item.title}
                    </h3>
                    <p className="mt-4 text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                    <div className="mt-6 w-16 h-px bg-border" />
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-background">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <FadeUp>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground tracking-tight">
              Ready to Experience Our Work?
            </h2>
            <p className="mt-6 text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto">
              Explore our collection of immersive games or reach out to learn
              more about what we are building.
            </p>
            <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                asChild
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-sm uppercase tracking-widest transition-all duration-500"
              >
                <Link to="/catalogue">View Catalogue</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-border text-muted-foreground hover:text-foreground hover:border-primary/50 px-8 py-6 text-sm uppercase tracking-widest transition-all duration-500 bg-transparent"
              >
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
