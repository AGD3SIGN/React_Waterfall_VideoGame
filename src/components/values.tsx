import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { StaggerContainer, StaggerItem, FadeUp } from "@/components/motion";

const values = [
  {
    number: "01",
    title: "Atmosphere",
    description:
      "Every frame is crafted to immerse you in worlds that breathe, pulse, and captivate. Visual storytelling at its finest.",
  },
  {
    number: "02",
    title: "Craftsmanship",
    description:
      "Meticulous attention to detail in every interaction, every sound, every moment. Quality that speaks for itself.",
  },
  {
    number: "03",
    title: "Narrative",
    description:
      "Stories that resonate, characters that stay with you, experiences that transform. We believe in the power of story.",
  },
  {
    number: "04",
    title: "Innovation",
    description:
      "Pushing boundaries while honoring timeless design principles. Technology in service of emotion and experience.",
  },
];

export function Values() {
  return (
    <section className="py-32 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <FadeUp>
          <div className="text-center mb-20">
            <span className="text-muted-foreground text-xs uppercase tracking-[0.3em]">
              Our Philosophy
            </span>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl text-foreground tracking-tight">
              What We Believe
            </h2>
          </div>
        </FadeUp>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {values.map((value) => (
            <StaggerItem key={value.number}>
              <div className="group p-8 lg:p-10 bg-background border border-border rounded-sm hover:border-primary/30 transition-all duration-700">
                <span className="text-primary text-sm font-mono tracking-wider">
                  {value.number}
                </span>
                <h3 className="mt-4 font-serif text-2xl md:text-3xl text-foreground tracking-tight">
                  {value.title}
                </h3>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
                <div className="mt-6 w-0 group-hover:w-16 h-px bg-primary transition-all duration-700" />
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeUp delay={0.3}>
          <div className="mt-20 text-center">
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-border text-muted-foreground hover:text-foreground hover:border-primary/50 px-8 py-6 text-sm uppercase tracking-widest transition-all duration-500 bg-transparent"
            >
              <Link to="/contact">Get in Touch</Link>
            </Button>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
