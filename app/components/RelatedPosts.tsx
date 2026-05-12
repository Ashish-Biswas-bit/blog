'use client'

import Link from 'next/link'
import { getAllPosts, Post } from '../lib/posts'
import { useIntersectionObserver } from '../hooks/useIntersectionObserver'

interface RelatedPostsProps {
  currentPost: Post
}

function RelatedCard({ post, index }: { post: Post; index: number }) {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.1 })

  return (
    <article
      ref={ref}
      className="group"
      style={{
        transitionDelay: `${index * 100}ms`,
      }}
    >
      <Link href={`/blog/${post.slug}`}>
        <div
          className={`card-hover overflow-hidden transition-all duration-600 ease-smooth ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="aspect-video relative overflow-hidden">
            <img
              src={post.image}
              alt={post.title}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-1000 ease-smooth"
            />
          </div>
          <div className="p-4">
            <span className="text-xs text-clay-600 font-medium uppercase tracking-wider">
              {post.category}
            </span>
            <h4 className="text-base font-bold text-ink-900 mt-1.5 group-hover:text-clay-600 transition-colors line-clamp-2 leading-snug">
              {post.title}
            </h4>
            <p className="text-ink-500 text-sm mt-2 line-clamp-2 leading-relaxed">
              {post.excerpt}
            </p>
          </div>
        </div>
      </Link>
    </article>
  )
}

export default function RelatedPosts({ currentPost }: RelatedPostsProps) {
  const allPosts = getAllPosts()

  // Find related posts by category or tags
  const relatedPosts = allPosts
    .filter(post => post.id !== currentPost.id)
    .filter(post =>
      post.category === currentPost.category ||
      post.tags.some(tag => currentPost.tags.includes(tag))
    )
    .slice(0, 3)

  // If no related posts by category/tags, get recent posts
  const postsToShow = relatedPosts.length > 0
    ? relatedPosts
    : allPosts.filter(post => post.id !== currentPost.id).slice(0, 3)

  if (postsToShow.length === 0) return null

  return (
    <section className="mt-16 pt-12 border-t border-ink-100">
      <div className="flex items-center gap-3 mb-8">
        <div className="divider-left" />
        <h3 className="text-lg font-bold text-ink-900">Related Stories</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {postsToShow.map((post, index) => (
          <RelatedCard key={post.id} post={post} index={index} />
        ))}
      </div>
    </section>
  )
}
