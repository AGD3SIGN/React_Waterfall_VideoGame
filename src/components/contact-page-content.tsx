"use client"

import React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/motion"

const contactMethods = [
  {
    title: "General Inquiries",
    description: "Questions about our games, company, or anything else.",
    email: "hello@waterfall.games"
  },
  {
    title: "Press & Media",
    description: "Interview requests, review copies, and media assets.",
    email: "press@waterfall.games"
  },
  {
    title: "Partnerships",
    description: "Business development and collaboration opportunities.",
    email: "partners@waterfall.games"
  },
]

export function ContactPageContent() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-20 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <FadeUp>
            <span className="text-muted-foreground text-xs uppercase tracking-[0.3em]">
              Reach Out
            </span>
            <h1 className="mt-4 font-serif text-5xl md:text-6xl lg:text-7xl text-foreground tracking-tight max-w-4xl">
              Let's Start a Conversation
            </h1>
            <p className="mt-6 text-muted-foreground text-lg leading-relaxed max-w-2xl">
              Whether you have questions about our games, want to explore partnership 
              opportunities, or just want to say hello, we would love to hear from you.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {contactMethods.map((method) => (
              <StaggerItem key={method.title}>
                <div className="group">
                  <h3 className="font-serif text-xl text-foreground tracking-tight">
                    {method.title}
                  </h3>
                  <p className="mt-2 text-muted-foreground text-sm leading-relaxed">
                    {method.description}
                  </p>
                  <a 
                    href={`mailto:${method.email}`}
                    className="inline-block mt-4 text-primary text-sm tracking-wide hover:underline underline-offset-4 transition-all duration-300"
                  >
                    {method.email}
                  </a>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-32 bg-background">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <FadeUp>
            <div className="text-center mb-16">
              <span className="text-muted-foreground text-xs uppercase tracking-[0.3em]">
                Send a Message
              </span>
              <h2 className="mt-4 font-serif text-4xl md:text-5xl text-foreground tracking-tight">
                Contact Form
              </h2>
              <p className="mt-6 text-muted-foreground leading-relaxed max-w-lg mx-auto">
                Fill out the form below and we will get back to you as soon as possible. 
                We typically respond within 2-3 business days.
              </p>
            </div>
          </FadeUp>

          <FadeUp delay={0.2}>
            {isSubmitted ? (
              <div className="text-center py-16">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                  <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-serif text-2xl text-foreground mb-2">Message Sent Successfully</h3>
                <p className="text-muted-foreground">Thank you for reaching out. We will be in touch soon.</p>
                <Button 
                  onClick={() => setIsSubmitted(false)}
                  variant="outline"
                  className="mt-8 border-border text-muted-foreground hover:text-foreground hover:border-primary/50"
                >
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="firstName" className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">
                      First Name
                    </label>
                    <Input
                      id="firstName"
                      name="firstName"
                      required
                      placeholder="Your first name"
                      className="bg-card border-border text-foreground placeholder:text-muted-foreground focus:border-primary/50 transition-colors duration-300"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">
                      Last Name
                    </label>
                    <Input
                      id="lastName"
                      name="lastName"
                      required
                      placeholder="Your last name"
                      className="bg-card border-border text-foreground placeholder:text-muted-foreground focus:border-primary/50 transition-colors duration-300"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">
                    Email Address
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="your@email.com"
                    className="bg-card border-border text-foreground placeholder:text-muted-foreground focus:border-primary/50 transition-colors duration-300"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">
                    Subject
                  </label>
                  <Input
                    id="subject"
                    name="subject"
                    required
                    placeholder="What would you like to discuss?"
                    className="bg-card border-border text-foreground placeholder:text-muted-foreground focus:border-primary/50 transition-colors duration-300"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    rows={8}
                    placeholder="Tell us more about your inquiry..."
                    className="bg-card border-border text-foreground placeholder:text-muted-foreground focus:border-primary/50 transition-colors duration-300 resize-none"
                  />
                </div>

                <div className="pt-4">
                  <Button 
                    type="submit"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 px-12 py-6 text-sm uppercase tracking-widest transition-all duration-500 disabled:opacity-50"
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </Button>
                </div>

                <p className="text-muted-foreground text-xs mt-6">
                  By submitting this form, you agree to our{" "}
                  <a href="/terms" className="text-foreground hover:text-primary transition-colors duration-300 underline underline-offset-4">
                    Terms of Service
                  </a>
                  {" "}and{" "}
                  <a href="/terms#privacy" className="text-foreground hover:text-primary transition-colors duration-300 underline underline-offset-4">
                    Privacy Policy
                  </a>.
                </p>
              </form>
            )}
          </FadeUp>
        </div>
      </section>

      {/* Location */}
      <section className="py-20 bg-card border-t border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <FadeUp>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <span className="text-muted-foreground text-xs uppercase tracking-[0.3em]">
                  Our Studio
                </span>
                <h3 className="mt-4 font-serif text-2xl text-foreground tracking-tight">
                  Based in San Francisco
                </h3>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  Our team works from a studio in the heart of San Francisco, 
                  with remote collaborators around the world. While we do not 
                  accept walk-ins, we are always happy to schedule meetings for 
                  press, partners, and industry professionals.
                </p>
              </div>
              <div className="flex flex-col justify-center">
                <div className="text-muted-foreground text-sm">
                  <p>Waterfall Games, Inc.</p>
                  <p className="mt-1">548 Market Street, Suite 34000</p>
                  <p>San Francisco, CA 94104</p>
                  <p className="mt-4">United States</p>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  )
}
