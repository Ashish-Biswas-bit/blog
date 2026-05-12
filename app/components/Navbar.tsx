'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect, useRef } from 'react'
import Search from './Search'
import { getAllPosts } from '../lib/posts'

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 })
  const posts = getAllPosts()
  const pathname = usePathname()
  const navRef = useRef<HTMLDivElement>(null)
  const activeLinkRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Update active indicator position
  useEffect(() => {
    if (activeLinkRef.current && navRef.current) {
      const linkRect = activeLinkRef.current.getBoundingClientRect()
      const navRect = navRef.current.getBoundingClientRect()
      setIndicatorStyle({
        left: linkRect.left - navRect.left,
        width: linkRect.width,
      })
    }
  }, [pathname])

  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/blog', label: 'Articles' },
    { href: '/about', label: 'About' },
  ]

  const isActive = (href: string) =>
    pathname === href || (href !== '/' && pathname.startsWith(href))

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-smooth ${
        isScrolled
          ? 'bg-white/85 backdrop-blur-xl shadow-soft border-b border-ink-100/50'
          : 'bg-transparent'
      }`}
    >
      <nav className="container-wide px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group"
          >
            <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-clay-400 to-clay-600 flex items-center justify-center shadow-soft transition-all duration-500 ease-smooth group-hover:scale-110 group-hover:shadow-soft-lg group-hover:rotate-[-3deg]">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold text-ink-900 leading-tight tracking-tight">The Chronicle</span>
              <span className="text-[10px] font-medium text-ink-400 leading-tight tracking-widest uppercase">News & Insights</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            <div ref={navRef} className="relative flex items-center gap-1">
              {/* Sliding indicator */}
              <div
                className="absolute bottom-0 h-0.5 bg-clay-400 rounded-full transition-all duration-300 ease-smooth"
                style={{
                  left: `${indicatorStyle.left}px`,
                  width: `${indicatorStyle.width}px`,
                  opacity: indicatorStyle.width > 0 ? 1 : 0,
                }}
              />

              {navItems.map((item) => {
                const active = isActive(item.href)
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    ref={active ? activeLinkRef : undefined}
                    className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ease-smooth ${
                      active
                        ? 'text-clay-600 bg-clay-50'
                        : 'text-ink-500 hover:text-ink-900 hover:bg-ink-50'
                    }`}
                  >
                    {item.label}
                  </Link>
                )
              })}
            </div>
            <div className="ml-4 pl-4 border-l border-ink-200">
              <Search posts={posts} />
            </div>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden relative w-10 h-10 rounded-lg text-ink-500 hover:text-ink-900 hover:bg-ink-50 transition-all duration-200"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          >
            <div className="w-5 h-5 flex flex-col justify-center gap-1.5 mx-auto">
              <span className={`block h-0.5 bg-current rounded-full transition-all duration-300 ease-smooth origin-center ${isMenuOpen ? 'rotate-45 translate-y-[0.375rem]' : ''}`} />
              <span className={`block h-0.5 bg-current rounded-full transition-all duration-300 ease-smooth ${isMenuOpen ? 'opacity-0 scale-x-0' : ''}`} />
              <span className={`block h-0.5 bg-current rounded-full transition-all duration-300 ease-smooth origin-center ${isMenuOpen ? '-rotate-45 -translate-y-[0.375rem]' : ''}`} />
            </div>
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-400 ease-smooth ${
            isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="pb-6 pt-2 border-t border-ink-100">
            <div className="flex flex-col gap-1">
              {navItems.map((item, index) => {
                const active = isActive(item.href)
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ease-smooth ${
                      active
                        ? 'text-clay-600 bg-clay-50'
                        : 'text-ink-500 hover:text-ink-900 hover:bg-ink-50'
                    }`}
                    style={{
                      transitionDelay: isMenuOpen ? `${index * 60}ms` : '0ms',
                      opacity: isMenuOpen ? 1 : 0,
                      transform: isMenuOpen ? 'translateY(0)' : 'translateY(-8px)',
                    }}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                )
              })}
              <div className="pt-4 px-1" style={{
                transitionDelay: isMenuOpen ? `${navItems.length * 60}ms` : '0ms',
                opacity: isMenuOpen ? 1 : 0,
                transform: isMenuOpen ? 'translateY(0)' : 'translateY(-8px)',
                transition: 'all 0.3s ease-out',
              }}>
                <Search posts={posts} />
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}
