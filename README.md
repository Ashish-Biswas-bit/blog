# Minimalist Blog

A clean, modern blog built with Next.js, Tailwind CSS, and TypeScript.

## Features

- **Minimalist Design**: Clean aesthetics following the 60-30-10 color rule
- **Fast Performance**: Built with Next.js for optimal loading speeds
- **Responsive**: Works beautifully on all devices
- **TypeScript**: Type-safe code for better development experience
- **Sample Content**: Includes 6 sample blog posts to get you started

## Tech Stack

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **React 18** - UI library

## Color Scheme (60-30-10 Rule)

- **60% Primary**: Light gray (#F9FAFB) - Background
- **30% Secondary**: Dark charcoal (#1F2937) - Text and secondary elements
- **10% Accent**: Blue (#3B82F6) - Buttons, links, and highlights

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
```

## Project Structure

```
blog/
├── app/
│   ├── components/      # Reusable components
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── lib/            # Utilities and data
│   │   └── posts.ts    # Blog post data
│   ├── blog/           # Blog pages
│   │   ├── page.tsx    # Blog listing
│   │   └── [slug]/     # Individual post pages
│   │       └── page.tsx
│   ├── about/          # About page
│   │   └── page.tsx
│   ├── globals.css     # Global styles
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Homepage
│   └── not-found.tsx   # 404 page
├── tailwind.config.ts  # Tailwind configuration
├── tsconfig.json       # TypeScript configuration
└── package.json
```

## Connecting to Supabase (Future)

The blog is currently using static data. To connect to Supabase:

1. Create a Supabase project
2. Install the Supabase client: `npm install @supabase/supabase-js`
3. Add environment variables:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your-project-url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```
4. Update `app/lib/posts.ts` to fetch from Supabase

## License

MIT License - feel free to use this for your own projects!
