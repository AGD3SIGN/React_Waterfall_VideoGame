import React from "react"
import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
})

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-playfair',
})

export const metadata: Metadata = {
  title: 'Waterfall | Premium Video Games',
  description: 'Crafting immersive experiences through atmosphere, storytelling, and meticulous design. Discover games that transcend entertainment.',
  keywords: ['video games', 'premium games', 'immersive gaming', 'atmospheric games'],
  authors: [{ name: 'Waterfall' }],
  openGraph: {
    title: 'Waterfall | Premium Video Games',
    description: 'Crafting immersive experiences through atmosphere, storytelling, and meticulous design.',
    type: 'website',
  },
    generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: '#1a1a1a',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased min-h-screen">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
