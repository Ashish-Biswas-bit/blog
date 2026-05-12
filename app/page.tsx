'use client'

import Link from 'next/link'
import { getFeaturedPosts, getLatestPosts, getBreakingNews } from './lib/posts'
import AnimatedStagger from './components/AnimatedStagger'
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

export default function Home() {
  const featuredPosts = getFeaturedPosts()
  const latestPosts = getLatestPosts(6)
  const breakingNews = getBreakingNews()
  const mainStory = featuredPosts[0]
  const sideStories = featuredPosts.slice(1, 3)

  return (
    <div className="min-h-screen">
      {/* Breaking News Ticker */}
      {breakingNews.length > 0 && (
        <div className="bg-ink-950 text-white border-b border-ink-800">
          <div className="container-wide px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-4 py-2.5">
              <span className="flex-shrink-0 px-2.5 py-1 bg-clay-500 text-white text-[10px] font-bold rounded-md uppercase tracking-wider animate-pulse-soft">
                Breaking
              </span>
              <div className="flex-1 overflow-hidden">
                <div className="flex gap-10 animate-marquee whitespace-nowrap">
                  {breakingNews.map((news) => (
                    <Link
                      key={news.id}
                      href={`/blog/${news.slug}`}
                      className="text-sm text-ink-300 hover:text-white transition-colors flex-shrink-0"
                    >
                      {news.title}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section — Featured Stories */}
      <SectionReveal>
        <section className="section-padding pb-0 sm:pb-0 lg:pb-0">
          <div className="container-wide">
            <div className="flex items-center gap-3 mb-8">
              <div className="divider-left animate-scale-in" />
              <span className="text-xs font-semibold text-clay-600 uppercase tracking-[0.15em] animate-fade-in animate-delay-150">Featured Stories</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main Featured Story */}
              {mainStory && (
                <article className="lg:col-span-2 group cursor-pointer animate-fade-in-up animate-delay-200">
                  <Link href={`/blog/${mainStory.slug}`}>
                    <div className="relative h-[420px] lg:h-[520px] rounded-2xl overflow-hidden shadow-elevated">
                      <img
                        src={mainStory.image}
                        alt={mainStory.title}
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-1000 ease-smooth"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/30 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                        <div className="flex items-center gap-3 mb-4">
                          {mainStory.breaking && (
                            <span className="px-2.5 py-1 bg-clay-500 text-white text-[10px] font-bold rounded-md uppercase tracking-wider">
                              Breaking
                            </span>
                          )}
                          <span className="px-2.5 py-1 bg-white/15 backdrop-blur-sm text-white text-[10px] font-medium rounded-md uppercase tracking-wider border border-white/10">
                            {mainStory.category}
                          </span>
                        </div>
                        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-3 leading-tight group-hover:text-clay-200 transition-colors duration-300">
                          {mainStory.title}
                        </h1>
                        <p className="text-ink-300 text-sm sm:text-base mb-4 line-clamp-2 max-w-2xl">
                          {mainStory.excerpt}
                        </p>
                        <div className="flex items-center gap-3 text-sm text-ink-400">
                          <img src={mainStory.authorImage} alt={mainStory.author} className="w-7 h-7 rounded-full object-cover ring-2 ring-white/20" />
                          <span className="font-medium text-ink-200">{mainStory.author}</span>
                          <span className="text-ink-500">&middot;</span>
                          <span>{mainStory.date}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </article>
              )}

              {/* Side Stories */}
              <div className="flex flex-col gap-5">
                {sideStories.map((post, index) => (
                  <article key={post.id} className={`group flex-1 animate-fade-in-up ${index === 0 ? 'animate-delay-300' : 'animate-delay-400'}`}>
                    <Link href={`/blog/${post.slug}`}>
                      <div className="relative h-full min-h-[180px] rounded-xl overflow-hidden shadow-soft-lg">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-1000 ease-smooth"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/40 to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-5">
                          <span className="px-2 py-0.5 bg-white/15 backdrop-blur-sm text-white text-[10px] font-medium rounded-md uppercase tracking-wider border border-white/10 inline-block mb-2">
                            {post.category}
                          </span>
                          <h3 className="text-base font-bold text-white leading-snug group-hover:text-clay-200 transition-colors line-clamp-2">
                            {post.title}
                          </h3>
                          <p className="text-ink-400 text-xs mt-1.5">{post.date} &middot; {post.readTime}</p>
                        </div>
                      </div>
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      </SectionReveal>

      {/* Latest News Section */}
      {latestPosts.length > 0 && (
        <SectionReveal delay={100}>
          <section className="section-padding">
            <div className="container-wide">
              <div className="flex items-end justify-between mb-10">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="divider-left animate-scale-in" />
                    <span className="text-xs font-semibold text-clay-600 uppercase tracking-[0.15em]">Latest</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-ink-900 tracking-tight">Recent Stories</h2>
                </div>
                <Link
                  href="/blog"
                  className="hidden sm:inline-flex items-center gap-2 text-sm font-medium text-ink-500 hover:text-clay-600 transition-colors group"
                >
                  View all articles
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300 ease-smooth" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {latestPosts.map((post, index) => (
                  <AnimatedStagger key={post.id} delay={index * 80} scrollTrigger threshold={0.15}>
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
                          <div className="absolute top-3 left-3 flex items-center gap-2">
                            {post.breaking && (
                              <span className="px-2 py-0.5 bg-clay-500 text-white text-[10px] font-bold rounded-md uppercase tracking-wider">
                                Breaking
                              </span>
                            )}
                            <span className="px-2 py-0.5 bg-white/90 text-ink-700 text-[10px] font-medium rounded-md uppercase tracking-wider shadow-soft">
                              {post.category}
                            </span>
                          </div>
                        </div>

                        {/* Content */}
                        <div className="p-5 flex-1 flex flex-col">
                          <h3 className="text-lg font-bold text-ink-900 mb-2 group-hover:text-clay-600 transition-colors line-clamp-2 leading-snug">
                            {post.title}
                          </h3>

                          <p className="text-ink-500 text-sm leading-relaxed line-clamp-2 flex-1">
                            {post.excerpt}
                          </p>

                          <div className="pt-4 mt-4 border-t border-ink-100 flex items-center justify-between">
                            <div className="flex items-center gap-2.5">
                              <img src={post.authorImage} alt={post.author} className="w-6 h-6 rounded-full object-cover ring-2 ring-ink-100" />
                              <span className="text-xs text-ink-400 font-medium">{post.author}</span>
                            </div>
                            <span className="text-xs text-ink-400">{post.date}</span>
                          </div>
                        </div>
                      </div>
                      </Link>
                    </article>
                  </AnimatedStagger>
                ))}
              </div>

              {/* Mobile view all link */}
              <div className="mt-8 text-center sm:hidden">
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 text-sm font-medium text-clay-600 hover:text-clay-700 transition-colors"
                >
                  View all articles
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </Link>
              </div>
            </div>
          </section>
        </SectionReveal>
      )}

      {/* Categories Section */}
      <SectionReveal delay={150}>
        <section className="section-padding bg-ink-50/50 border-t border-ink-100">
          <div className="container-wide">
            <div className="flex items-center gap-3 mb-8">
              <div className="divider-left animate-scale-in" />
              <span className="text-xs font-semibold text-clay-600 uppercase tracking-[0.15em]">Categories</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-ink-900 mb-8 tracking-tight">Browse by Topic</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                { name: 'Technology', icon: 'M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3', color: 'from-mist-400 to-mist-600' },
                { name: 'World', icon: 'M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418', color: 'from-sage-400 to-sage-600' },
                { name: 'Business', icon: 'M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5m.75-9l3-3 2.148 2.148A12.061 12.061 0 0116.5 7.605', color: 'from-clay-400 to-clay-600' },
                { name: 'Science', icon: 'M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5', color: 'from-mist-400 to-mist-600' },
                { name: 'Sports', icon: 'M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z', color: 'from-sage-400 to-sage-600' },
                { name: 'Politics', icon: 'M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z', color: 'from-clay-400 to-clay-600' },
              ].map((category, index) => (
                <Link
                  key={category.name}
                  href={`/blog?category=${category.name}`}
                  className="group card p-5 hover:shadow-soft-lg hover:border-clay-200 transition-all duration-500 ease-smooth text-center"
                  style={{
                    transitionDelay: `${index * 60}ms`,
                    opacity: 0,
                    animation: `fadeInUp 0.5s ease-out ${index * 60}ms forwards`,
                  }}
                >
                  <div className={`w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center shadow-soft group-hover:scale-110 group-hover:rotate-[-5deg] transition-all duration-500 ease-smooth`}>
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d={category.icon} />
                    </svg>
                  </div>
                  <span className="text-sm font-semibold text-ink-700 group-hover:text-clay-600 transition-colors duration-300">
                    {category.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </SectionReveal>

      {/* Newsletter Section */}
      <SectionReveal delay={200}>
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-ink-950 via-ink-900 to-ink-950" />
          <div className="absolute inset-0 bg-dots opacity-30" />

          <div className="relative section-padding">
            <div className="container-tight text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 mb-8 animate-float">
                <svg className="w-8 h-8 text-clay-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
              </div>

              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 tracking-tight">Stay Informed</h2>
              <p className="text-lg text-ink-400 mb-10 max-w-lg mx-auto leading-relaxed">
                Get the week's most important stories delivered to your inbox every Saturday morning.
              </p>

              <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <div className="flex-1 relative">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full px-4 py-3.5 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 text-white placeholder-ink-500 focus:outline-none focus:ring-2 focus:ring-clay-500 focus:bg-white/10 transition-all duration-300 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3.5 bg-clay-500 hover:bg-clay-600 text-white font-semibold rounded-xl transition-all duration-300 ease-smooth shadow-soft hover:shadow-soft-lg active:scale-[0.97] text-sm press-effect"
                >
                  Subscribe
                </button>
              </form>

              <p className="mt-5 text-sm text-ink-500">
                Join 50,000+ readers. No spam, ever. Unsubscribe anytime.
              </p>
            </div>
          </div>
        </section>
      </SectionReveal>
    </div>
  )
}
