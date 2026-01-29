import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ContactPageContent } from "@/components/contact-page-content"

export const metadata: Metadata = {
  title: "Contact | Waterfall",
  description: "Get in touch with Waterfall. We'd love to hear from you about our games, partnerships, or any questions you might have.",
}

export default function ContactPage() {
  return (
    <main>
      <Navigation />
      <ContactPageContent />
      <Footer />
    </main>
  )
}
