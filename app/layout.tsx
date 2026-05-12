import type { Metadata } from 'next'
import React from 'react'
import './globals.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

export const metadata: Metadata = {
  title: 'The Chronicle — News & Insights',
  description: 'Curated news and in-depth analysis on technology, science, business, and world affairs. Stay informed with stories that matter.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-pt-20 scroll-smooth">
      <body className="font-sans antialiased bg-paper-50 text-ink-900 min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow pt-16 sm:pt-18">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
