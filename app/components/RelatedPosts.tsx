import Link from 'next/link'
import { getAllPosts, Post } from '../lib/posts'

interface RelatedPostsProps {
  currentPost: Post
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
    <section className="mt-16 pt-12 border-t border-gray-200">
      <h3 className="text-xl font-bold text-gray-900 mb-6">
        Related Posts
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {postsToShow.map((post) => (
          <article key={post.id} className="group">
            <Link href={`/blog/${post.slug}`}>
              <div className="bg-white rounded-xl overflow-hidden border border-gray-200 hover:border-blue-200 hover:shadow-md transition-all duration-300">
                <div className="aspect-video relative overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <span className="text-xs text-blue-600 font-medium">
                    {post.category}
                  </span>
                  <h4 className="text-base font-semibold text-gray-900 mt-1 group-hover:text-blue-600 transition-colors line-clamp-2">
                    {post.title}
                  </h4>
                  <p className="text-gray-500 text-sm mt-2 line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}
