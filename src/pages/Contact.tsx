import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { ContactPageContent } from "@/components/contact-page-content";
import { Helmet } from "react-helmet-async";

export default function ContactPage() {
  return (
    <main>
      <Helmet>
        <title>Contact | Waterfall</title>
        <meta
          name="description"
          content="Get in touch with Waterfall. We'd love to hear from you about our games, partnerships, or any questions you might have."
        />
      </Helmet>
      <Navigation />
      <ContactPageContent />
      <Footer />
    </main>
  );
}
