'use client'

import Link from 'next/link'
import { useIntersectionObserver } from './hooks/useIntersectionObserver'

function SectionReveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.1 })

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-smooth ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

export default function NotFound() {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-paper-50">
      <div className="text-center max-w-lg">
        {/* Decorative 404 Display */}
        <SectionReveal>
          <div className="relative mb-8">
            {/* Background decorative circle */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-64 h-64 rounded-full bg-clay-100/50 animate-float" />
            </div>

            {/* 404 Number */}
            <div className="relative">
              <span className="text-[10rem] sm:text-[12rem] font-bold leading-none tracking-tighter text-ink-950/5 select-none">
                404
              </span>
            </div>

            {/* Overlay icon */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-soft-lg hover:shadow-soft-lg transition-all duration-500 ease-smooth hover:scale-105">
                <svg className="w-20 h-20 text-clay-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>
        </SectionReveal>

        {/* Error Message */}
        <SectionReveal delay={100}>
          <div className="relative space-y-4 mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-clay-100 text-clay-700 text-xs font-medium rounded-full uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-clay-500 animate-pulse-soft" />
              Error 404
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold text-ink-900">
              Page Not Found
            </h1>

            <p className="text-ink-500 leading-relaxed max-w-sm mx-auto">
              The page you're looking for doesn't exist or has been moved.
              Let's get you back on track.
            </p>
          </div>
        </SectionReveal>

        {/* Action Buttons */}
        <SectionReveal delay={200}>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/"
              className="btn-primary inline-flex items-center justify-center gap-2 group press-effect"
            >
              <svg className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform duration-300 ease-smooth" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              Go Home
            </Link>

            <Link
              href="/blog"
              className="btn-secondary inline-flex items-center justify-center gap-2 group press-effect"
            >
              Browse Posts
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300 ease-smooth" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </SectionReveal>

        {/* Helpful Links */}
        <SectionReveal delay={300}>
          <div className="mt-10 pt-8 border-t border-ink-200">
            <p className="text-ink-400 text-sm">
              Try checking the URL or use the navigation above.
            </p>
          </div>
        </SectionReveal>
      </div>
    </div>
  )
}
