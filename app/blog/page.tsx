'use client'

import Link from 'next/link'
import { getAllPosts, getAllCategories } from '../lib/posts'
import Search from '../components/Search'
import AnimatedStagger from '../components/AnimatedStagger'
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

export default function BlogPage() {
  const posts = getAllPosts()
  const categories = getAllCategories()

  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <SectionReveal>
        <section className="section-padding pb-0 sm:pb-0 lg:pb-0">
          <div className="container-wide">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="divider-left animate-scale-in" />
                <span className="text-xs font-semibold text-clay-600 uppercase tracking-[0.15em] animate-fade-in animate-delay-150">Our Journal</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-ink-900 tracking-tight mb-4 animate-fade-in-up animate-delay-200">
                All Articles
              </h1>
              <p className="text-lg text-ink-500 leading-relaxed max-w-xl animate-fade-in-up animate-delay-300">
                Explore our collection of in-depth stories, analysis, and insights on the topics that shape our world.
              </p>
            </div>

            {/* Search + Categories */}
            <div className="mt-10 pb-8 border-b border-ink-100 animate-fade-in-up animate-delay-350">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
                <div className="flex flex-wrap gap-2">
                  <button className="tag-active press-effect">
                    All
                  </button>
                  {categories.map((category) => (
                    <button
                      key={category}
                      className="tag-default press-effect"
                    >
                      {category}
                    </button>
                  ))}
                </div>
                <div className="w-full sm:w-72">
                  <Search posts={posts} />
                </div>
              </div>
            </div>
          </div>
        </section>
      </SectionReveal>

      {/* Posts Grid */}
      <SectionReveal delay={100}>
        <section className="section-padding">
          <div className="container-wide">
            {posts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {posts.map((post, index) => (
                  <AnimatedStagger key={post.id} delay={index * 60} scrollTrigger threshold={0.15}>
                    <article className="group">
                      <Link href={`/blog/${post.slug}`}>
                      <div className="card-hover h-full flex flex-col overflow-hidden">
                        {/* Image */}
                        <div className="aspect-[16/10] relative overflow-hidden">
                          <img
                            src={post.image}
                            alt={post.title}
                            className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-1000 ease-smooth"
                          />
                          <div className="absolute top-3 left-3">
                            <span className="px-2.5 py-1 bg-white/90 text-ink-700 text-[10px] font-medium rounded-md uppercase tracking-wider shadow-soft">
                              {post.category}
                            </span>
                          </div>
                        </div>

                        {/* Content */}
                        <div className="p-5 flex-1 flex flex-col">
                          <div className="flex items-center gap-2 text-xs text-ink-400 mb-3">
                            <span className="flex items-center gap-1">
                              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              {post.readTime}
                            </span>
                            <span className="text-ink-300">&middot;</span>
                            <span>{post.date}</span>
                          </div>

                          <h2 className="text-lg font-bold text-ink-900 mb-2 group-hover:text-clay-600 transition-colors line-clamp-2 leading-snug">
                            {post.title}
                          </h2>

                          <p className="text-ink-500 text-sm leading-relaxed mb-4 flex-1 line-clamp-3">
                            {post.excerpt}
                          </p>

                          <div className="flex items-center justify-between pt-4 border-t border-ink-100">
                            <div className="flex items-center gap-2.5">
                              <img src={post.authorImage} alt={post.author} className="w-6 h-6 rounded-full object-cover ring-2 ring-ink-100" />
                              <span className="text-xs text-ink-400 font-medium">{post.author}</span>
                            </div>
                            <span className="text-clay-600 text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all duration-300 ease-smooth">
                              Read
                              <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-300 ease-smooth" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                              </svg>
                            </span>
                          </div>
                        </div>
                      </div>
                    </Link>
                    </article>
                  </AnimatedStagger>
                ))}
              </div>
            ) : (
              <div className="text-center py-24 animate-fade-in-up">
                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-ink-50 flex items-center justify-center">
                  <svg className="w-8 h-8 text-ink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5m6 4.125l2.25 2.25m0 0l2.25 2.25M12 13.875l2.25-2.25M12 13.875l-2.25 2.25M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
                  </svg>
                </div>
                <p className="text-ink-500 text-lg font-medium">No articles found</p>
                <p className="text-ink-400 text-sm mt-1">Check back soon for new stories.</p>
              </div>
            )}
          </div>
        </section>
      </SectionReveal>
    </div>
  )
}
