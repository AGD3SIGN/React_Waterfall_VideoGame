import { Navigation } from "@/components/navigation";
import { Hero } from "@/components/hero";
import { Values } from "@/components/values";
import { CataloguePreview } from "@/components/catalogue-preview";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";
import { Helmet } from "react-helmet-async";

export default function HomePage() {
  return (
    <main>
      <Helmet>
        <title>Waterfall | Premium Video Games</title>
        <meta
          name="description"
          content="Crafting immersive experiences through atmosphere, storytelling, and meticulous design. Discover games that transcend entertainment."
        />
      </Helmet>
      <Navigation />
      <Hero />
      <Values />
      <CataloguePreview />
      <ContactSection />
      <Footer />
    </main>
  );
}
