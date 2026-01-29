import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { CatalogueGrid } from "@/components/catalogue-grid";
import { Helmet } from "react-helmet-async";

export default function CataloguePage() {
  return (
    <main>
      <Helmet>
        <title>Catalogue | Waterfall</title>
        <meta
          name="description"
          content="Explore our collection of immersive video games. Each title crafted with atmosphere, storytelling, and meticulous attention to detail."
        />
      </Helmet>
      <Navigation />
      <CatalogueGrid />
      <Footer />
    </main>
  );
}
