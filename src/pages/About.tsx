import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { AboutContent } from "@/components/about-content";
import { Helmet } from "react-helmet-async";

export default function AboutPage() {
  return (
    <main>
      <Helmet>
        <title>About | Waterfall</title>
        <meta
          name="description"
          content="Our story, our philosophy, and the passion that drives us to create unforgettable gaming experiences."
        />
      </Helmet>
      <Navigation />
      <AboutContent />
      <Footer />
    </main>
  );
}
