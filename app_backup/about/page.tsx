import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { AboutContent } from "@/components/about-content"

export const metadata: Metadata = {
  title: "About | Waterfall",
  description: "Our story, our philosophy, and the passion that drives us to create unforgettable gaming experiences.",
}

export default function AboutPage() {
  return (
    <main>
      <Navigation />
      <AboutContent />
      <Footer />
    </main>
  )
}
