"use client"

import React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { FadeUp } from "@/components/motion"

export function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  return (
    <section className="py-32 bg-card">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <FadeUp>
          <div className="text-center mb-16">
            <span className="text-muted-foreground text-xs uppercase tracking-[0.3em]">
              Start a Conversation
            </span>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl text-foreground tracking-tight">
              Get in Touch
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed max-w-lg mx-auto">
              Have a question or want to learn more about our games? 
              We would love to hear from you.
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
              <h3 className="font-serif text-2xl text-foreground mb-2">Message Sent</h3>
              <p className="text-muted-foreground">We will be in touch soon.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">
                    Name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    required
                    placeholder="Your name"
                    className="bg-background border-border text-foreground placeholder:text-muted-foreground focus:border-primary/50 transition-colors duration-300"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">
                    Email
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="your@email.com"
                    className="bg-background border-border text-foreground placeholder:text-muted-foreground focus:border-primary/50 transition-colors duration-300"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="subject" className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">
                  Subject
                </label>
                <Input
                  id="subject"
                  name="subject"
                  required
                  placeholder="What is this about?"
                  className="bg-background border-border text-foreground placeholder:text-muted-foreground focus:border-primary/50 transition-colors duration-300"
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
                  rows={6}
                  placeholder="Tell us more..."
                  className="bg-background border-border text-foreground placeholder:text-muted-foreground focus:border-primary/50 transition-colors duration-300 resize-none"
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
  )
}
