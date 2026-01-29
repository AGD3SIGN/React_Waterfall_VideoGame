import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { TermsContent } from "@/components/terms-content";
import { Helmet } from "react-helmet-async";

export default function TermsPage() {
  return (
    <main>
      <Helmet>
        <title>Terms of Service | Waterfall</title>
        <meta
          name="description"
          content="Terms of Service and Privacy Policy for Waterfall Games. Read about our policies regarding your use of our website and services."
        />
      </Helmet>
      <Navigation />
      <TermsContent />
      <Footer />
    </main>
  );
}
