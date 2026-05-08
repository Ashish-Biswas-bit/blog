export interface Post {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  category: string
  date: string
  readTime: string
  featured: boolean
  tags: string[]
  image: string
}

const posts: Post[] = [
  {
    id: '1',
    slug: 'getting-started-with-nextjs',
    title: 'Getting Started with Next.js',
    excerpt: 'Learn how to build modern web applications with Next.js, the React framework for production.',
    content: `
Next.js is a powerful React framework that enables you to build fast, user-friendly web applications. It comes with built-in features like server-side rendering, static site generation, and API routes.

## Why Next.js?

Next.js provides an excellent developer experience with features like:
- Automatic routing based on file system
- Server-side rendering and static generation
- Built-in CSS and Sass support
- API routes for backend functionality
- Fast refresh for instant feedback

## Getting Started

To create a new Next.js application, run:

\`\`\`bash
npx create-next-app@latest my-app
\`\`\`

This will set up everything you need to start building your application.
    `,
    category: 'Development',
    date: 'May 5, 2024',
    readTime: '5 min read',
    featured: true,
    tags: ['Next.js', 'React', 'Web Development'],
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80'
  },
  {
    id: '2',
    slug: 'mastering-tailwind-css',
    title: 'Mastering Tailwind CSS',
    excerpt: 'Discover how to create beautiful, responsive designs quickly with utility-first CSS.',
    content: `
Tailwind CSS is a utility-first CSS framework that allows you to build custom designs without ever leaving your HTML. It provides low-level utility classes that let you build completely custom designs.

## The Utility-First Approach

Instead of writing custom CSS, you use pre-defined utility classes:

\`\`\`html
<div class="bg-blue-500 text-white p-4 rounded-lg">
  This is a styled div
</div>
\`\`\`

## Customization

Tailwind is highly customizable. You can configure colors, fonts, spacing, and more in your tailwind.config.js file.

## Responsive Design

Creating responsive designs is easy with Tailwind's responsive modifiers:

\`\`\`html
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  <!-- Responsive grid -->
</div>
\`\`\`
    `,
    category: 'Design',
    date: 'May 3, 2024',
    readTime: '4 min read',
    featured: true,
    tags: ['CSS', 'Tailwind', 'Design'],
    image: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=800&q=80'
  },
  {
    id: '3',
    slug: 'the-art-of-minimalism',
    title: 'The Art of Minimalism in Web Design',
    excerpt: 'Explore how minimalist design principles can improve user experience and create elegant websites.',
    content: `
Minimalism in web design is about stripping away the unnecessary while preserving what's essential. It's not about having less for the sake of it, but about having exactly what you need.

## Key Principles

1. **Whitespace**: Give your content room to breathe
2. **Typography**: Use clear, readable fonts
3. **Color**: Limit your palette to essential colors
4. **Content**: Focus on quality over quantity

## Benefits

- Faster load times
- Better mobile experience
- Improved readability
- Clearer communication

## The 60-30-10 Rule

A popular approach to color distribution:
- 60% dominant/neutral color
- 30% secondary color
- 10% accent color

This creates visual harmony while maintaining interest.
    `,
    category: 'Design',
    date: 'May 1, 2024',
    readTime: '6 min read',
    featured: true,
    tags: ['Minimalism', 'Design', 'UX'],
    image: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=800&q=80'
  },
  {
    id: '4',
    slug: 'building-accessible-websites',
    title: 'Building Accessible Websites',
    excerpt: 'Learn the fundamentals of web accessibility and how to make your sites usable by everyone.',
    content: `
Web accessibility ensures that websites are usable by people of all abilities and disabilities. It's not just a nice-to-have—it's essential for creating inclusive web experiences.

## Core Principles

The WCAG guidelines are organized around four principles:

1. **Perceivable**: Information must be presentable in ways users can perceive
2. **Operable**: Interface components must be operable by all users
3. **Understandable**: Information and UI operation must be understandable
4. **Robust**: Content must work with current and future assistive technologies

## Practical Tips

- Use semantic HTML elements
- Provide alt text for images
- Ensure sufficient color contrast
- Support keyboard navigation
- Use ARIA labels where needed

## Testing

Regular testing with screen readers and keyboard-only navigation helps ensure your site is truly accessible.
    `,
    category: 'Development',
    date: 'April 28, 2024',
    readTime: '7 min read',
    featured: false,
    tags: ['Accessibility', 'A11y', 'Web Development'],
    image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800&q=80'
  },
  {
    id: '5',
    slug: 'typescript-best-practices',
    title: 'TypeScript Best Practices',
    excerpt: 'Improve your TypeScript code with these proven patterns and techniques.',
    content: `
TypeScript adds static type checking to JavaScript, helping you catch errors early and write more maintainable code.

## Essential Practices

1. **Enable Strict Mode**: Always use strict mode for maximum type safety
2. **Use Type Inference**: Let TypeScript infer types when possible
3. **Define Interfaces**: Create clear contracts for your data structures
4. **Avoid Any**: Use unknown instead of any for better type safety

## Advanced Patterns

- Generics for reusable components
- Union types for flexible APIs
- Utility types for common transformations
- Type guards for runtime type checking

## Configuration

A good tsconfig.json is essential:

\`\`\`json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true
  }
}
\`\`\`
    `,
    category: 'Development',
    date: 'April 25, 2024',
    readTime: '5 min read',
    featured: false,
    tags: ['TypeScript', 'JavaScript', 'Programming'],
    image: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&q=80'
  },
  {
    id: '6',
    slug: 'modern-css-features',
    title: 'Modern CSS Features You Should Know',
    excerpt: 'Stay up to date with the latest CSS features that can improve your styling workflow.',
    content: `
CSS has evolved significantly in recent years. Here are some modern features that can enhance your styling capabilities.

## CSS Grid and Flexbox

Master these layout systems for responsive designs:

\`\`\`css
.container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1rem;
}
\`\`\`

## CSS Custom Properties

Variables in CSS for easier theming:

\`\`\`css
:root {
  --primary-color: #3b82f6;
  --spacing: 1rem;
}
\`\`\`

## Container Queries

Responsive design based on container size rather than viewport:

\`\`\`css
@container (min-width: 400px) {
  .card {
    display: flex;
  }
}
\`\`\`

## Other Features

- :has() selector for parent selection
- aspect-ratio property
- gap property for flexbox
- CSS nesting
    `,
    category: 'Design',
    date: 'April 22, 2024',
    readTime: '6 min read',
    featured: false,
    tags: ['CSS', 'Web Design', 'Frontend'],
    image: 'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=800&q=80'
  }
]

export function getAllPosts(): Post[] {
  return posts
}

export function getFeaturedPosts(): Post[] {
  return posts.filter(post => post.featured)
}

export function getRecentPosts(limit: number = 4): Post[] {
  return posts
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, limit)
}

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find(post => post.slug === slug)
}

export function getPostsByCategory(category: string): Post[] {
  return posts.filter(post => post.category.toLowerCase() === category.toLowerCase())
}

export function getAllCategories(): string[] {
  const categories = new Set(posts.map(post => post.category))
  return Array.from(categories)
}
