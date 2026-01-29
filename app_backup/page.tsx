import { Navigation } from "@/components/navigation"
import { Hero } from "@/components/hero"
import { Values } from "@/components/values"
import { CataloguePreview } from "@/components/catalogue-preview"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main>
      <Navigation />
      <Hero />
      <Values />
      <CataloguePreview />
      <ContactSection />
      <Footer />
    </main>
  )
}
