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
    title: post.title,
    description: post.excerpt,
  }
}

export default function BlogPostPage({ params }: Props) {
  const post = getPostBySlug(params.slug)

  if (!post) {
    notFound()
  }

  // After notFound(), TypeScript doesn't know the code stops, so we assert post is defined
  const postData = post!

  return (
    <>
      <ReadingProgress />
      <article className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <ol className="flex items-center space-x-2 text-sm text-gray-500">
            <li>
              <Link href="/" className="hover:text-blue-600 transition-colors">
                Home
              </Link>
            </li>
            <li>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </li>
            <li>
              <Link href="/blog" className="hover:text-blue-600 transition-colors">
                Blog
              </Link>
            </li>
            <li>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </li>
            <li className="text-gray-700 font-medium truncate">
              {postData.title}
            </li>
          </ol>
        </nav>

        {/* Post Header */}
        <header className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
              {postData.category}
            </span>
            <span className="text-gray-500 text-sm">{postData.date}</span>
            <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
            <span className="text-gray-500 text-sm">{postData.readTime}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            {postData.title}
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            {postData.excerpt}
          </p>
        </header>

        {/* Featured Image */}
        <div className="w-full h-64 sm:h-80 lg:h-96 rounded-2xl overflow-hidden mb-12 shadow-lg">
          <img
            src={postData.image}
            alt={postData.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Post Content */}
        <div className="prose prose-lg max-w-none">
          <div className="prose-headings:text-gray-900 prose-headings:font-bold prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-4 prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3 prose-p:text-gray-600 prose-p:leading-relaxed prose-p:mb-6 prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline prose-strong:text-gray-800 prose-code:bg-gray-100 prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-code:text-sm prose-pre:bg-gray-900 prose-pre:p-4 prose-pre:rounded-lg prose-pre:overflow-x-auto prose-ul:text-gray-600 prose-ol:text-gray-600 prose-li:mb-2">
            <Content content={postData.content} />
          </div>
        </div>

        {/* Tags */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <div className="flex flex-wrap gap-2">
            {postData.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm hover:bg-blue-100 hover:text-blue-700 transition-colors cursor-pointer"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <Link
              href="/blog"
              className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium transition-colors"
            >
              <svg className="mr-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to all posts
            </Link>
            <BackToTop />
          </div>
        </div>

        {/* Share Buttons */}
        <div className="mt-8 pt-8 border-t border-gray-200">
          <ShareButtons title={postData.title} slug={postData.slug} />
        </div>

        {/* Related Posts */}
        <RelatedPosts currentPost={postData} />
      </div>
      </article>
    </>
  )
}

// Simple content renderer - in a real app, you'd use a markdown parser
function Content({ content }: { content: string }) {
  // Convert markdown-like content to HTML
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
        // End code block
        elements.push(
          <pre key={`code-${index}`} className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto mb-6">
            <code className="text-sm font-mono">{codeContent.trim()}</code>
          </pre>
        )
        inCodeBlock = false
        codeContent = ''
        language = ''
      } else {
        // Start code block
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
        <h2 key={index} className="text-2xl font-bold text-gray-900 mt-12 mb-4">
          {trimmedLine.slice(3)}
        </h2>
      )
      return
    }

    if (trimmedLine.startsWith('### ')) {
      elements.push(
        <h3 key={index} className="text-xl font-bold text-gray-900 mt-8 mb-3">
          {trimmedLine.slice(4)}
        </h3>
      )
      return
    }

    // Handle numbered lists (simple implementation)
    if (/^\d+\./.test(trimmedLine)) {
      const content = trimmedLine.replace(/^\d+\.\s*/, '')
      elements.push(
        <li key={index} className="text-gray-600 mb-2 ml-6 list-decimal">
          {content}
        </li>
      )
      return
    }

    // Handle bullet points
    if (trimmedLine.startsWith('- ')) {
      elements.push(
        <li key={index} className="text-gray-600 mb-2 ml-6 list-disc">
          {trimmedLine.slice(2)}
        </li>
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
          `<code class="bg-gray-100 px-1 py-0.5 rounded text-sm font-mono text-gray-800">${code}</code>`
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
          className="text-gray-600 leading-relaxed mb-6"
          dangerouslySetInnerHTML={{ __html: processedLine }}
        />
      )
    }
  })

  return <div>{elements}</div>
}
