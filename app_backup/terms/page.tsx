import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { TermsContent } from "@/components/terms-content"

export const metadata: Metadata = {
  title: "Terms of Service | Waterfall",
  description: "Terms of Service and Privacy Policy for Waterfall Games. Read about our policies regarding your use of our website and services.",
}

export default function TermsPage() {
  return (
    <main>
      <Navigation />
      <TermsContent />
      <Footer />
    </main>
  )
}
