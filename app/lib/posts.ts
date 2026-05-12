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
  breaking: boolean
  author: string
  authorImage: string
  tags: string[]
  image: string
}

const posts: Post[] = [
  {
    id: '1',
    slug: 'tech-giants-unveil-ai-breakthrough',
    title: 'Tech Giants Unveil Revolutionary AI Breakthrough in Healthcare',
    excerpt: 'Major technology companies announce a groundbreaking AI system capable of detecting early-stage diseases with 99% accuracy, revolutionizing preventive healthcare.',
    content: `
In a landmark announcement today, leading technology companies revealed a revolutionary artificial intelligence system that promises to transform the healthcare industry. The new AI platform, developed through a collaborative effort between major tech firms and medical institutions, has demonstrated unprecedented accuracy in detecting early-stage diseases.

## Breakthrough Capabilities

The AI system utilizes advanced machine learning algorithms trained on millions of medical records, imaging data, and clinical studies. Key features include:

1. **Early Detection**: Identifies diseases up to 18 months before traditional diagnostic methods
2. **Multi-Disease Screening**: Capable of detecting over 50 different conditions simultaneously
3. **99% Accuracy Rate**: Outperforms human specialists in clinical trials
4. **Real-Time Analysis**: Processes patient data in seconds

## Healthcare Revolution

Medical experts are calling this development a "paradigm shift" in preventive medicine. The system is expected to:

- Reduce healthcare costs by 40%
- Save millions of lives through early intervention
- Democratize access to specialist-level diagnostics
- Enable personalized treatment plans

## Rollout Timeline

The technology will be deployed in partnership with 500 hospitals worldwide starting next quarter, with full commercial availability expected by 2025.
    `,
    category: 'Technology',
    date: 'May 9, 2026',
    readTime: '4 min read',
    featured: true,
    breaking: true,
    author: 'Sarah Chen',
    authorImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
    tags: ['AI', 'Healthcare', 'Technology'],
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80'
  },
  {
    id: '2',
    slug: 'global-climate-summit-reaches-historic-agreement',
    title: 'Global Climate Summit Reaches Historic Agreement on Carbon Emissions',
    excerpt: 'World leaders commit to aggressive carbon reduction targets, marking a turning point in the fight against climate change.',
    content: `
In an unprecedented display of international cooperation, world leaders gathered at the Global Climate Summit have reached a historic agreement that experts say could be the turning point in addressing climate change.

## Key Commitments

The agreement includes several groundbreaking provisions:

- **50% Carbon Reduction by 2030**: All 195 participating nations commit to halving emissions
- **$2 Trillion Green Fund**: New financing mechanism for developing nations
- **Renewable Energy Mandate**: 80% renewable energy target by 2040
- **Carbon Border Tax**: New mechanism to prevent carbon leakage

## Economic Impact

Economists project the agreement will:

- Create 30 million green jobs globally
- Accelerate clean technology innovation
- Redirect $15 trillion in investment over the next decade
- Establish carbon pricing as the new economic standard

## Implementation Plan

Countries must submit detailed implementation plans within 90 days, with quarterly progress reviews beginning next year.
    `,
    category: 'World',
    date: 'May 8, 2026',
    readTime: '5 min read',
    featured: true,
    breaking: false,
    author: 'Michael Torres',
    authorImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
    tags: ['Climate', 'Environment', 'Politics'],
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80'
  },
  {
    id: '3',
    slug: 'space-exploration-milestone-mars-mission',
    title: 'First Human Mars Mission Successfully Launches, Marking New Era in Space Exploration',
    excerpt: 'International crew of six astronauts begins historic journey to Mars, with landing scheduled for 2027.',
    content: `
Humanity's greatest space exploration achievement to date launched successfully today as the Mars Pioneer mission blasted off from Kennedy Space Center, carrying an international crew of six astronauts on an unprecedented journey to the Red Planet.

## Mission Details

The Mars Pioneer represents the culmination of decades of international cooperation:

- **Crew Composition**: 2 Americans, 2 Europeans, 1 Japanese, 1 Indian astronaut
- **Journey Duration**: 9 months to reach Mars orbit
- **Stay Duration**: 18-month surface mission
- **Return Trip**: Scheduled for late 2028

## Revolutionary Technology

The spacecraft features cutting-edge innovations:

- Advanced life support systems recycling 98% of all resources
- Nuclear propulsion reducing travel time by 40%
- AI-assisted navigation and hazard detection
- 3D printing capabilities for on-site construction

## Scientific Objectives

The mission aims to:

1. Establish permanent human presence on Mars
2. Search for signs of past or present life
3. Test in-situ resource utilization
4. Prepare for future colonization efforts

## Global Celebration

Over 2 billion people watched the launch live, making it the most-watched event in human history.
    `,
    category: 'Science',
    date: 'May 7, 2026',
    readTime: '6 min read',
    featured: true,
    breaking: true,
    author: 'Dr. Emily Watson',
    authorImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
    tags: ['Space', 'Mars', 'Science'],
    image: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=800&q=80'
  },
  {
    id: '4',
    slug: 'cryptocurrency-market-surges-to-new-heights',
    title: 'Cryptocurrency Market Surges to $5 Trillion as Institutional Adoption Accelerates',
    excerpt: 'Bitcoin and major cryptocurrencies reach all-time highs following major corporate treasury adoption announcements.',
    content: `
The cryptocurrency market has officially crossed the $5 trillion mark for the first time in history, as major corporations and financial institutions accelerate their adoption of digital assets.

## Market Leaders

- **Bitcoin**: Surpassed $150,000 per coin
- **Ethereum**: Reached $12,000 with DeFi expansion
- **Solana**: Gained 300% following enterprise partnerships
- **Total Market Cap**: $5.2 trillion globally

## Institutional Adoption

Major developments driving the surge:

1. **Fortune 500 Treasury Holdings**: 50 companies now hold Bitcoin
2. **ETF Inflows**: $50 billion in new institutional investment this quarter
3. **Central Bank Digital Currencies**: 87 countries now developing CBDCs
4. **Payment Integration**: Major retailers accepting crypto payments

## Regulatory Progress

The U.S. Securities and Exchange Commission approved:

- Spot Bitcoin and Ethereum ETFs
- Clear tax guidelines for crypto transactions
- Framework for stablecoin regulation
- Guidelines for DeFi protocols

## Expert Analysis

Analysts predict continued growth as traditional finance and cryptocurrency markets converge, with projections of $10 trillion market cap by 2027.
    `,
    category: 'Business',
    date: 'May 6, 2026',
    readTime: '4 min read',
    featured: false,
    breaking: false,
    author: 'James Liu',
    authorImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80',
    tags: ['Crypto', 'Bitcoin', 'Finance'],
    image: 'https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=800&q=80'
  },
  {
    id: '5',
    slug: 'olympic-games-record-breaking-opening',
    title: 'Olympic Games Open with Spectacular Ceremony, Multiple World Records Already Broken',
    excerpt: 'The 2026 Summer Olympics begin in Los Angeles with stunning ceremony and early record-breaking performances.',
    content: `
The 2026 Summer Olympic Games officially opened last night in Los Angeles with a breathtaking ceremony that celebrated both athletic achievement and human unity, while competition has already begun with several world records shattered in preliminary rounds.

## Opening Ceremony Highlights

The three-hour spectacle featured:

- 85,000 spectators at the newly renovated LA Memorial Coliseum
- Drone light show with 50,000 synchronized units
- Performance by global music superstars
- Parade of 206 nations with 11,000 athletes
- First-ever zero-carbon Olympic opening ceremony

## Early Record Breakers

Competition started with historic performances:

1. **Swimming**: New world record in men's 100m freestyle (45.92 seconds)
2. **Weightlifting**: Women's 76kg category record shattered by 8kg
3. **Archery**: Perfect score achieved in team competition
4. **Track Cycling**: Team pursuit record broken by 2.3 seconds

## New Sports Debut

This year's Olympics feature four new medal events:

- Breaking (breakdancing)
- Sport climbing (combined)
- Skateboarding (street and park)
- Surfing (shortboard)

## Medal Predictions

Experts project close competition between the United States, China, and Great Britain for the overall medal count.
    `,
    category: 'Sports',
    date: 'May 5, 2026',
    readTime: '5 min read',
    featured: false,
    breaking: false,
    author: 'Maria Rodriguez',
    authorImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80',
    tags: ['Olympics', 'Sports', 'Records'],
    image: 'https://images.unsplash.com/photo-1461896836934- voices-d5ed9sda4e5e9e7c4b0b3?w=800&q=80'
  },
  {
    id: '6',
    slug: 'revolutionary-battery-technology-announced',
    title: 'Revolutionary Battery Technology Promises 1000-Mile Electric Vehicle Range',
    excerpt: 'New solid-state battery breakthrough could eliminate range anxiety and accelerate EV adoption worldwide.',
    content: `
A major breakthrough in battery technology announced today promises to revolutionize the electric vehicle industry by delivering 1,000 miles of range on a single charge, potentially eliminating the primary barrier to widespread EV adoption.

## The Breakthrough

Researchers at the Energy Innovation Institute unveiled:

- **Solid-State Design**: Eliminates liquid electrolyte fire risks
- **Silicon Nanowire Anode**: 10x energy density improvement
- **5-Minute Charging**: 0-80% charge in under 5 minutes
- **15-Year Lifespan**: Minimal degradation over time
- **-40°C to 60°C Operation**: Extreme temperature resilience

## Industry Impact

Major automakers have already announced partnerships:

- Tesla: Integration into 2027 Model lineup
- Toyota: Plans for hydrogen-battery hybrid systems
- Volkswagen: €20 billion investment in new factories
- Chinese manufacturers: Mass production beginning Q1 2027

## Environmental Benefits

The new batteries will:

- Reduce EV costs by 40% at scale
- Eliminate cobalt and nickel requirements
- Enable 100% recyclable battery packs
- Support grid-scale energy storage solutions

## Consumer Timeline

First vehicles with 1000-mile range expected to hit dealerships by mid-2027, with prices comparable to current gas-powered vehicles.
    `,
    category: 'Technology',
    date: 'May 4, 2026',
    readTime: '4 min read',
    featured: false,
    breaking: false,
    author: 'David Kim',
    authorImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80',
    tags: ['EV', 'Battery', 'Clean Energy'],
    image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800&q=80'
  },
  {
    id: '7',
    slug: 'universal-basic-income-pilot-shows-promising-results',
    title: 'Universal Basic Income Pilot Shows Promising Results in Multiple Countries',
    excerpt: 'Three-year study reveals UBI participants show improved health outcomes, educational attainment, and entrepreneurial activity.',
    content: `
Comprehensive results from the largest Universal Basic Income pilot program to date have been released, showing significant positive impacts on participant well-being, economic security, and community development across 12 countries.

## Study Findings

The $500 million study tracked 100,000 participants receiving $1,000 monthly:

**Health Outcomes:**
- 35% reduction in hospital visits
- 42% decrease in reported stress levels
- 28% improvement in mental health scores
- 50% reduction in food insecurity

**Economic Impact:**
- 45% increase in entrepreneurship
- 30% more time spent in education/training
- 25% increase in charitable giving
- 60% improvement in housing stability

## Participant Stories

Case studies reveal transformative impacts:

- Single parents able to pursue career training
- Artists and creatives dedicating time to their craft
- Small business owners expanding operations
- Students completing degrees without debt

## Policy Implications

Governments are now considering:

- Nationwide UBI programs
- Integration with existing social services
- Technology-sector taxation to fund programs
- Regional pilot expansions

## Economic Modeling

Economists estimate a $1,000/month UBI would cost 12% of GDP but generate 15% in economic stimulus through increased spending and productivity.
    `,
    category: 'World',
    date: 'May 3, 2026',
    readTime: '6 min read',
    featured: false,
    breaking: false,
    author: 'Lisa Anderson',
    authorImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80',
    tags: ['UBI', 'Economy', 'Social Policy'],
    image: 'https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=800&q=80'
  },
  {
    id: '8',
    slug: 'quantum-computing-breakthrough-commercial-applications',
    title: 'Quantum Computing Breakthrough Brings Commercial Applications Within Reach',
    excerpt: 'Scientists achieve quantum advantage in drug discovery and financial modeling, with practical applications expected within two years.',
    content: `
Scientists at leading quantum computing research centers have achieved a significant milestone in practical quantum computing, demonstrating quantum advantage in real-world applications including drug discovery and complex financial modeling.

## Quantum Achievement

The breakthrough centers on:

- **Error Correction**: 99.9% accuracy in quantum calculations
- **Stable Qubits**: 10,000+ stable quantum bits maintained for hours
- **Room Temperature Operation**: New materials eliminate extreme cooling requirements
- **Cloud Integration**: Quantum systems accessible via standard APIs

## Commercial Applications

Immediate use cases showing quantum advantage:

1. **Pharmaceutical Research**: Drug discovery accelerated from years to months
2. **Financial Optimization**: Portfolio optimization 1000x faster
3. **Climate Modeling**: Weather prediction accuracy increased 85%
4. **Supply Chain**: Global logistics optimized in real-time
5. **Cryptography**: Unbreakable quantum encryption deployed

## Industry Partnerships

Major companies investing in quantum transition:

- **IBM**: $5 billion quantum cloud infrastructure
- **Google**: Quantum AI integration across services
- **JPMorgan**: Quantum trading algorithms in production
- **Pfizer**: Quantum drug discovery platform operational

## Timeline

Commercial quantum advantage expected across multiple sectors by 2028, with consumer applications following by 2030.
    `,
    category: 'Technology',
    date: 'May 2, 2026',
    readTime: '5 min read',
    featured: false,
    breaking: false,
    author: 'Dr. Alan Foster',
    authorImage: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&q=80',
    tags: ['Quantum', 'Computing', 'Science'],
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=80'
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

export function getBreakingNews(): Post[] {
  return posts.filter(post => post.breaking)
}

export function getLatestPosts(limit: number = 6): Post[] {
  return posts
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, limit)
}
