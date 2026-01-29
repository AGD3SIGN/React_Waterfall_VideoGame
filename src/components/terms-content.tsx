"use client"

import { FadeUp } from "@/components/motion"

const termsOfService = [
  {
    title: "1. Acceptance of Terms",
    content: `By accessing and using the Waterfall website and services, you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.

These terms apply to all visitors, users, and others who access or use our services.`
  },
  {
    title: "2. Use of Services",
    content: `You agree to use our services only for lawful purposes and in accordance with these Terms. You agree not to:

• Use the services in any way that violates applicable laws or regulations
• Attempt to gain unauthorized access to any portion of the services
• Interfere with or disrupt the integrity or performance of the services
• Transmit any harmful code, viruses, or malicious software
• Collect or harvest any information from our services without consent`
  },
  {
    title: "3. Intellectual Property",
    content: `All content, features, and functionality of our services, including but not limited to text, graphics, logos, images, audio, video, and software, are owned by Waterfall Games, Inc. and are protected by international copyright, trademark, and other intellectual property laws.

You may not reproduce, distribute, modify, create derivative works of, publicly display, or otherwise exploit any of our content without express written permission.`
  },
  {
    title: "4. User Content",
    content: `If you submit content to our services (such as feedback, suggestions, or messages through our contact forms), you grant us a non-exclusive, royalty-free, perpetual, and worldwide license to use, reproduce, modify, and distribute that content in connection with our services.

You represent that you own or have the necessary rights to the content you submit.`
  },
  {
    title: "5. Third-Party Links",
    content: `Our services may contain links to third-party websites or services that are not owned or controlled by Waterfall. We have no control over and assume no responsibility for the content, privacy policies, or practices of any third-party sites or services.`
  },
  {
    title: "6. Disclaimer of Warranties",
    content: `Our services are provided "as is" and "as available" without any warranties of any kind, either express or implied. We do not warrant that our services will be uninterrupted, secure, or error-free.`
  },
  {
    title: "7. Limitation of Liability",
    content: `To the fullest extent permitted by law, Waterfall Games, Inc. shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly.`
  },
  {
    title: "8. Changes to Terms",
    content: `We reserve the right to modify these terms at any time. We will notify users of any material changes by updating the "Last Updated" date at the top of this page. Your continued use of our services after any changes constitutes acceptance of the new terms.`
  },
]

const privacyPolicy = [
  {
    title: "1. Information We Collect",
    content: `We collect information you provide directly to us, such as when you fill out a contact form, subscribe to our newsletter, or communicate with us. This may include:

• Name and contact information (email address, phone number)
• Company or organization name
• Message content and correspondence history
• Any other information you choose to provide`
  },
  {
    title: "2. How We Use Your Information",
    content: `We use the information we collect to:

• Respond to your inquiries and provide customer support
• Send you updates, newsletters, and marketing communications (with your consent)
• Improve and develop our services
• Comply with legal obligations
• Protect our rights and prevent fraud`
  },
  {
    title: "3. Information Sharing",
    content: `We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except:

• To trusted service providers who assist us in operating our website and conducting our business
• When required by law or to protect our rights
• In connection with a merger, acquisition, or sale of assets`
  },
  {
    title: "4. Data Security",
    content: `We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet is 100% secure.`
  },
  {
    title: "5. Cookies and Tracking",
    content: `We use cookies and similar tracking technologies to analyze trends, administer the website, and gather demographic information. You can control cookies through your browser settings, though this may affect your experience on our site.`
  },
  {
    title: "6. Your Rights",
    content: `Depending on your location, you may have rights regarding your personal information, including:

• The right to access your personal data
• The right to correct inaccurate data
• The right to request deletion of your data
• The right to opt out of marketing communications

To exercise these rights, please contact us at privacy@waterfall.games.`
  },
  {
    title: "7. Children's Privacy",
    content: `Our services are not directed to individuals under the age of 13. We do not knowingly collect personal information from children under 13. If you become aware that a child has provided us with personal information, please contact us.`
  },
  {
    title: "8. Contact Us",
    content: `If you have any questions about this Privacy Policy or our data practices, please contact us at:

Waterfall Games, Inc.
548 Market Street, Suite 34000
San Francisco, CA 94104
Email: privacy@waterfall.games`
  },
]

export function TermsContent() {
  return (
    <>
      {/* Header */}
      <section className="pt-40 pb-16 bg-background">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <FadeUp>
            <span className="text-muted-foreground text-xs uppercase tracking-[0.3em]">
              Legal
            </span>
            <h1 className="mt-4 font-serif text-5xl md:text-6xl text-foreground tracking-tight">
              Terms & Privacy
            </h1>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Last updated: January 2026
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Terms of Service */}
      <section className="py-16 bg-background">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <FadeUp>
            <h2 className="font-serif text-3xl text-foreground tracking-tight mb-12">
              Terms of Service
            </h2>
          </FadeUp>
          
          <div className="space-y-12">
            {termsOfService.map((section, index) => (
              <FadeUp key={section.title} delay={index * 0.05}>
                <div className="border-l-2 border-border pl-6 hover:border-primary/50 transition-colors duration-500">
                  <h3 className="text-lg font-medium text-foreground mb-4">
                    {section.title}
                  </h3>
                  <div className="text-muted-foreground leading-relaxed whitespace-pre-line">
                    {section.content}
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div className="border-t border-border" />
      </div>

      {/* Privacy Policy */}
      <section id="privacy" className="py-16 bg-background scroll-mt-32">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <FadeUp>
            <h2 className="font-serif text-3xl text-foreground tracking-tight mb-12">
              Privacy Policy
            </h2>
          </FadeUp>
          
          <div className="space-y-12">
            {privacyPolicy.map((section, index) => (
              <FadeUp key={section.title} delay={index * 0.05}>
                <div className="border-l-2 border-border pl-6 hover:border-primary/50 transition-colors duration-500">
                  <h3 className="text-lg font-medium text-foreground mb-4">
                    {section.title}
                  </h3>
                  <div className="text-muted-foreground leading-relaxed whitespace-pre-line">
                    {section.content}
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Contact for Questions */}
      <section className="py-16 bg-card border-t border-border">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <FadeUp>
            <p className="text-muted-foreground">
              Have questions about our terms or privacy practices?{" "}
              <a 
                href="/contact" 
                className="text-foreground hover:text-primary transition-colors duration-300 underline underline-offset-4"
              >
                Contact us
              </a>
            </p>
          </FadeUp>
        </div>
      </section>
    </>
  )
}
