import React from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPostBySlug, getAllPosts } from '../../lib/posts'
import BackToTop from './BackToTop'
import ReadingProgress from '../../components/ReadingProgress'
import ShareButtons from '../../components/ShareButtons'
import RelatedPosts from '../../components/RelatedPosts'

interface Props {
  params: {
    slug: string
  }
}

export async function generateStaticParams() {
  const posts = getAllPosts()
  return posts.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }: Props) {
  const post = getPostBySlug(params.slug)

  if (!post) {
    return {
      title: 'Post Not Found',
    }
  }

  return {
    title: `${post.title} — The Chronicle`,
    description: post.excerpt,
  }
}

export default function BlogPostPage({ params }: Props) {
  const post = getPostBySlug(params.slug)

  if (!post) {
    notFound()
  }

  const postData = post!

  return (
    <>
      <ReadingProgress />
      <article className="min-h-screen">
        <div className="container-tight px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          {/* Breadcrumb */}
          <nav className="mb-10 animate-fade-in-down">
            <ol className="flex items-center gap-2 text-sm text-ink-400">
              <li>
                <Link href="/" className="hover:text-clay-600 transition-colors duration-200 link-underline">
                  Home
                </Link>
              </li>
              <li className="text-ink-300">/</li>
              <li>
                <Link href="/blog" className="hover:text-clay-600 transition-colors duration-200 link-underline">
                  Articles
                </Link>
              </li>
              <li className="text-ink-300">/</li>
              <li className="text-ink-600 font-medium truncate max-w-[200px]">
                {postData.title}
              </li>
            </ol>
          </nav>

          {/* Post Header */}
          <header className="mb-12 animate-fade-in-up">
            <div className="flex flex-wrap items-center gap-3 mb-5">
              <span className="badge-clay press-effect">
                {postData.category}
              </span>
              <span className="text-sm text-ink-400">{postData.date}</span>
              <span className="w-1 h-1 rounded-full bg-ink-300" />
              <span className="text-sm text-ink-400">{postData.readTime}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-ink-900 mb-6 leading-[1.1] tracking-tight">
              {postData.title}
            </h1>
            <p className="text-lg sm:text-xl text-ink-500 leading-relaxed max-w-3xl">
              {postData.excerpt}
            </p>

            {/* Author info */}
            <div className="flex items-center gap-4 mt-8 pt-6 border-t border-ink-100">
              <img
                src={postData.authorImage}
                alt={postData.author}
                className="w-12 h-12 rounded-full object-cover ring-2 ring-ink-100 animate-scale-in"
              />
              <div>
                <p className="text-sm font-semibold text-ink-900">{postData.author}</p>
                <p className="text-xs text-ink-400">Staff Writer</p>
              </div>
            </div>
          </header>

          {/* Featured Image */}
          <div className="relative aspect-[2/1] sm:aspect-[21/9] rounded-2xl overflow-hidden mb-14 shadow-elevated animate-image-load">
            <img
              src={postData.image}
              alt={postData.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Post Content */}
          <div className="prose-article animate-fade-in-up animate-delay-150">
            <Content content={postData.content} />
          </div>

          {/* Tags */}
          <div className="mt-14 pt-8 border-t border-ink-100 animate-fade-in-up animate-delay-200">
            <div className="flex flex-wrap gap-2">
              {postData.tags.map((tag) => (
                <span
                  key={tag}
                  className="tag-default cursor-pointer press-effect"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="mt-10 pt-8 border-t border-ink-100 animate-fade-in-up animate-delay-250">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
              <Link
                href="/blog"
                className="btn-ghost gap-2 group"
              >
                <svg className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform duration-300 ease-smooth" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                </svg>
                Back to articles
              </Link>
              <BackToTop />
            </div>
          </div>

          {/* Share Buttons */}
          <div className="mt-10 pt-8 border-t border-ink-100 animate-fade-in-up animate-delay-300">
            <ShareButtons title={postData.title} slug={postData.slug} />
          </div>

          {/* Related Posts */}
          <div className="animate-fade-in-up animate-delay-350">
            <RelatedPosts currentPost={postData} />
          </div>
        </div>
      </article>
    </>
  )
}

// Simple content renderer - in a real app, you'd use a markdown parser
function Content({ content }: { content: string }) {
  const lines = content.split('\n')
  const elements: React.ReactElement[] = []
  let inCodeBlock = false
  let codeContent = ''
  let language = ''

  lines.forEach((line, index) => {
    const trimmedLine = line.trim()

    // Handle code blocks
    if (trimmedLine.startsWith('```')) {
      if (inCodeBlock) {
        elements.push(
          <pre key={`code-${index}`}>
            <code>{codeContent.trim()}</code>
          </pre>
        )
        inCodeBlock = false
        codeContent = ''
        language = ''
      } else {
        inCodeBlock = true
        language = trimmedLine.slice(3)
      }
      return
    }

    if (inCodeBlock) {
      codeContent += line + '\n'
      return
    }

    // Handle headers
    if (trimmedLine.startsWith('## ')) {
      elements.push(
        <h2 key={index}>{trimmedLine.slice(3)}</h2>
      )
      return
    }

    if (trimmedLine.startsWith('### ')) {
      elements.push(
        <h3 key={index}>{trimmedLine.slice(4)}</h3>
      )
      return
    }

    // Handle numbered lists
    if (/^\d+\./.test(trimmedLine)) {
      const content = trimmedLine.replace(/^\d+\.\s*/, '')
      elements.push(
        <li key={index} className="ml-6 list-decimal">{content}</li>
      )
      return
    }

    // Handle bullet points
    if (trimmedLine.startsWith('- ')) {
      elements.push(
        <li key={index} className="ml-6 list-disc">{trimmedLine.slice(2)}</li>
      )
      return
    }

    // Handle inline code
    let processedLine = line
    const codeMatches = processedLine.match(/`([^`]+)`/g)
    if (codeMatches) {
      codeMatches.forEach((match) => {
        const code = match.slice(1, -1)
        processedLine = processedLine.replace(
          match,
          `<code>${code}</code>`
        )
      })
    }

    // Handle bold text
    processedLine = processedLine.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')

    // Regular paragraph
    if (trimmedLine) {
      elements.push(
        <p
          key={index}
          dangerouslySetInnerHTML={{ __html: processedLine }}
        />
      )
    }
  })

  return <div>{elements}</div>
}
