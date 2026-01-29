import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { CatalogueGrid } from "@/components/catalogue-grid"

export const metadata: Metadata = {
  title: "Catalogue | Waterfall",
  description: "Explore our collection of immersive video games. Each title crafted with atmosphere, storytelling, and meticulous attention to detail.",
}

export default function CataloguePage() {
  return (
    <main>
      <Navigation />
      <CatalogueGrid />
      <Footer />
    </main>
  )
}
