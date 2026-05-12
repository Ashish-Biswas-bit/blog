'use client'

import Link from 'next/link'
import { useIntersectionObserver } from '../hooks/useIntersectionObserver'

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

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <SectionReveal>
        <section className="section-padding pb-0 sm:pb-0 lg:pb-0">
          <div className="container-tight">
            <div className="flex items-center gap-3 mb-4">
              <div className="divider-left animate-scale-in" />
              <span className="text-xs font-semibold text-clay-600 uppercase tracking-[0.15em] animate-fade-in animate-delay-150">About</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-ink-900 tracking-tight mb-6 animate-fade-in-up animate-delay-200">
              Our mission is to deliver <span className="gradient-text">clarity</span> in a noisy world.
            </h1>
            <p className="text-lg sm:text-xl text-ink-500 leading-relaxed max-w-2xl animate-fade-in-up animate-delay-300">
              The Chronicle was founded on a simple belief: that quality journalism and thoughtful analysis
              are essential for an informed society. We cut through the noise to bring you stories that matter.
            </p>
          </div>
        </section>
      </SectionReveal>

      {/* Values Section */}
      <SectionReveal delay={100}>
        <section className="section-padding">
          <div className="container-tight">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: 'M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18', color: 'bg-clay-100', iconColor: 'text-clay-600', title: 'Integrity First', desc: 'Every story is rigorously fact-checked and verified. We hold ourselves to the highest standards of journalistic integrity and transparency.' },
                { icon: 'M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418', color: 'bg-sage-100', iconColor: 'text-sage-600', title: 'Global Perspective', desc: 'We cover stories from every corner of the world, bringing diverse viewpoints and deep contextual understanding to every article.' },
                { icon: 'M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z', color: 'bg-mist-100', iconColor: 'text-mist-600', title: 'Impact Driven', desc: 'We don\'t just report news — we aim to drive meaningful conversations and empower readers with knowledge they can act on.' },
              ].map((value, index) => (
                <div
                  key={value.title}
                  className="card p-6 sm:p-8 hover:shadow-soft-lg hover:border-clay-200 transition-all duration-500 ease-smooth hover:-translate-y-1"
                  style={{
                    transitionDelay: `${index * 100}ms`,
                    opacity: 0,
                    animation: `fadeInUp 0.5s ease-out ${index * 100 + 200}ms forwards`,
                  }}
                >
                  <div className={`w-12 h-12 rounded-xl ${value.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                    <svg className={`w-6 h-6 ${value.iconColor}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d={value.icon} />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-ink-900 mb-3">{value.title}</h3>
                  <p className="text-ink-500 text-sm leading-relaxed">{value.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </SectionReveal>

      {/* Story Section */}
      <SectionReveal delay={150}>
        <section className="section-padding bg-ink-50/50 border-t border-ink-100">
          <div className="container-tight">
            <div className="flex items-center gap-3 mb-4">
              <div className="divider-left animate-scale-in" />
              <span className="text-xs font-semibold text-clay-600 uppercase tracking-[0.15em]">Our Story</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-ink-900 mb-6 tracking-tight">How We Started</h2>
            <div className="space-y-5 text-ink-500 leading-relaxed text-base sm:text-lg">
              <p className="animate-fade-in-up animate-delay-200">
                The Chronicle was born in 2024 from a shared frustration with the state of modern media.
                We saw an industry increasingly driven by clickbait, polarization, and shallow coverage
                of complex issues. Our founders — a team of experienced journalists, technologists, and
                designers — set out to build something different.
              </p>
              <p className="animate-fade-in-up animate-delay-300">
                What started as a small newsletter among friends has grown into a trusted publication
                reaching over 50,000 readers monthly. We've remained true to our founding principles:
                depth over speed, accuracy over sensationalism, and substance over style.
              </p>
              <p className="animate-fade-in-up animate-delay-400">
                Today, our team spans 12 countries, bringing together expertise in technology, science,
                business, politics, and culture. We're independent, reader-supported, and committed to
                delivering the context and analysis you need to understand our rapidly changing world.
              </p>
            </div>
          </div>
        </section>
      </SectionReveal>

      {/* Tech Stack */}
      <SectionReveal delay={200}>
        <section className="section-padding">
          <div className="container-tight">
            <div className="bg-ink-950 rounded-2xl p-8 sm:p-12 text-white shadow-elevated">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-0.5 bg-clay-400 rounded-full" />
                <span className="text-xs font-semibold text-clay-400 uppercase tracking-[0.15em]">Technology</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold mb-4 tracking-tight">Built for Performance</h2>
              <p className="text-ink-400 mb-8 max-w-xl leading-relaxed">
                We use modern web technologies to deliver a fast, accessible, and beautiful reading experience.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { name: 'Next.js', desc: 'React Framework' },
                  { name: 'TypeScript', desc: 'Type Safety' },
                  { name: 'Tailwind CSS', desc: 'Utility Styling' },
                  { name: 'Supabase', desc: 'Data Platform' },
                ].map((tech, index) => (
                  <div
                    key={tech.name}
                    className="text-center p-5 bg-ink-800/50 rounded-xl border border-ink-700/50 hover:border-clay-500/30 transition-all duration-500 ease-smooth hover:-translate-y-1 hover:shadow-lg"
                    style={{
                      transitionDelay: `${index * 80}ms`,
                      opacity: 0,
                      animation: `fadeInUp 0.5s ease-out ${index * 80 + 300}ms forwards`,
                    }}
                  >
                    <span className="text-clay-400 font-semibold text-sm">{tech.name}</span>
                    <p className="text-ink-500 text-xs mt-1">{tech.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </SectionReveal>

      {/* CTA */}
      <SectionReveal delay={250}>
        <section className="section-padding pt-0 sm:pt-0 lg:pt-0">
          <div className="container-tight text-center">
            <div className="card p-8 sm:p-12 hover:shadow-soft-lg transition-all duration-500 ease-smooth">
              <h2 className="text-2xl sm:text-3xl font-bold text-ink-900 mb-4 tracking-tight">Start Exploring</h2>
              <p className="text-ink-500 mb-8 max-w-md mx-auto leading-relaxed">
                Dive into our collection of stories and discover insights on technology, science, business, and world affairs.
              </p>
              <Link
                href="/blog"
                className="btn-primary gap-2 group"
              >
                Browse Articles
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300 ease-smooth" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
            </div>
          </div>
        </section>
      </SectionReveal>
    </div>
  )
}
