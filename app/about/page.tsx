import Link from 'next/link'

export const metadata = {
  title: 'About - Minimalist Blog',
  description: 'Learn more about the Minimalist Blog and our mission.',
}

export default function AboutPage() {
  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-secondary-900 mb-6">
            About <span className="text-accent-600">Minimalist</span>
          </h1>
          <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
            A blog dedicated to thoughtful writing, clean design, and the art of simplicity.
          </p>
        </div>

        {/* Mission Section */}
        <section className="mb-16">
          <div className="bg-white rounded-2xl p-8 sm:p-12 border border-primary-200">
            <h2 className="text-2xl sm:text-3xl font-bold text-secondary-900 mb-6">
              Our Mission
            </h2>
            <div className="space-y-4 text-secondary-600 leading-relaxed">
              <p>
                Minimalist was created with a simple goal: to provide a clean, distraction-free 
                reading experience that puts content first. In a world of information overload, 
                we believe in the power of simplicity.
              </p>
              <p>
                We follow the 60-30-10 design rule to create visual harmony: 60% neutral colors 
                for the background, 30% secondary colors for text and UI elements, and 10% accent 
                colors to highlight important actions and links.
              </p>
              <p>
                Every element on this site serves a purpose. No unnecessary decorations, 
                no distracting animations—just pure, focused content.
              </p>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-secondary-900 mb-8 text-center">
            What We Offer
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 border border-primary-200 hover:border-accent-200 hover:shadow-lg transition-all">
              <div className="w-12 h-12 bg-accent-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-accent-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-secondary-900 mb-2">Clean Design</h3>
              <p className="text-secondary-600 text-sm">
                Minimalist aesthetics that put content first and eliminate distractions.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 border border-primary-200 hover:border-accent-200 hover:shadow-lg transition-all">
              <div className="w-12 h-12 bg-accent-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-accent-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-secondary-900 mb-2">Fast Performance</h3>
              <p className="text-secondary-600 text-sm">
                Built with Next.js for lightning-fast page loads and smooth navigation.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 border border-primary-200 hover:border-accent-200 hover:shadow-lg transition-all">
              <div className="w-12 h-12 bg-accent-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-accent-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-secondary-900 mb-2">Quality Content</h3>
              <p className="text-secondary-600 text-sm">
                Thoughtfully written articles on development, design, and technology.
              </p>
            </div>
          </div>
        </section>

        {/* Tech Stack */}
        <section className="mb-16">
          <div className="bg-secondary-900 rounded-2xl p-8 sm:p-12 text-white">
            <h2 className="text-2xl sm:text-3xl font-bold mb-6">
              Built With Modern Technology
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-secondary-800 rounded-lg">
                <span className="text-accent-400 font-semibold">Next.js</span>
                <p className="text-secondary-400 text-sm mt-1">React Framework</p>
              </div>
              <div className="text-center p-4 bg-secondary-800 rounded-lg">
                <span className="text-accent-400 font-semibold">TypeScript</span>
                <p className="text-secondary-400 text-sm mt-1">Type Safety</p>
              </div>
              <div className="text-center p-4 bg-secondary-800 rounded-lg">
                <span className="text-accent-400 font-semibold">Tailwind CSS</span>
                <p className="text-secondary-400 text-sm mt-1">Styling</p>
              </div>
              <div className="text-center p-4 bg-secondary-800 rounded-lg">
                <span className="text-accent-400 font-semibold">Supabase</span>
                <p className="text-secondary-400 text-sm mt-1">Database</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-secondary-900 mb-4">
            Ready to Start Reading?
          </h2>
          <p className="text-secondary-600 mb-8 max-w-xl mx-auto">
            Explore our collection of articles and discover insights on modern web development and design.
          </p>
          <Link
            href="/blog"
            className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-white bg-accent-600 hover:bg-accent-700 rounded-lg transition-colors shadow-lg"
          >
            Explore Posts
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </section>
      </div>
    </div>
  )
}
