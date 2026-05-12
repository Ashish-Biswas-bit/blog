'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { Post } from '../lib/posts'

interface SearchProps {
  posts: Post[]
}

export default function Search({ posts }: SearchProps) {
  const [query, setQuery] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const filteredPosts = query.length > 1
    ? posts.filter(post =>
        post.title.toLowerCase().includes(query.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(query.toLowerCase()) ||
        post.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
      ).slice(0, 5)
    : []

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false)
        inputRef.current?.blur()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <div className="relative">
      {/* Search Input */}
      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          placeholder="Search articles..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setIsOpen(e.target.value.length > 1)
          }}
          onFocus={() => query.length > 1 && setIsOpen(true)}
          className="w-full sm:w-64 px-4 py-2.5 pl-10 bg-ink-50/50 border border-ink-200 rounded-xl text-ink-700 placeholder-ink-400 focus:outline-none focus:ring-2 focus:ring-clay-400/50 focus:bg-white focus:border-clay-300 transition-all duration-300 ease-smooth text-sm"
        />
        <svg
          className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
        </svg>
        {query && (
          <button
            onClick={() => {
              setQuery('')
              setIsOpen(false)
              inputRef.current?.focus()
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-600 transition-all duration-200 hover:scale-110"
            aria-label="Clear search"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Search Results Dropdown */}
      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div
            className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-elevated border border-ink-100 overflow-hidden z-50 transition-all duration-300 ease-smooth origin-top"
            style={{
              opacity: isOpen ? 1 : 0,
              transform: isOpen ? 'translateY(0) scale(1)' : 'translateY(-8px) scale(0.96)',
            }}
          >
            {filteredPosts.length > 0 ? (
              <div className="max-h-80 overflow-y-auto scrollbar-hide">
                {filteredPosts.map((post, index) => (
                  <Link
                    key={post.id}
                    href={`/blog/${post.slug}`}
                    onClick={() => {
                      setQuery('')
                      setIsOpen(false)
                    }}
                    className="flex items-start gap-3 p-4 hover:bg-ink-50 transition-all duration-200 border-b border-ink-100 last:border-b-0 group"
                    style={{
                      animation: `fadeInUp 0.3s ease-out ${index * 60}ms both`,
                    }}
                  >
                    <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 ring-2 ring-ink-100 group-hover:ring-clay-200 transition-all duration-300">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-semibold text-ink-900 line-clamp-1 group-hover:text-clay-600 transition-colors">
                        {post.title}
                      </h4>
                      <p className="text-xs text-ink-500 mt-1 line-clamp-2">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-xs text-clay-600 font-medium">
                          {post.category}
                        </span>
                        <span className="text-xs text-ink-400">
                          {post.readTime}
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="p-6 text-center animate-fade-in">
                <svg className="w-8 h-8 mx-auto mb-2 text-ink-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                </svg>
                <p className="text-ink-500 text-sm">No results found for &ldquo;{query}&rdquo;</p>
                <p className="text-ink-400 text-xs mt-1">Try a different search term</p>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  )
}
