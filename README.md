# Smart Ads - AI Video Ads Studio Website

A world-class marketing website for Smart Ads, an AI video ad studio that creates cinematic, high-converting video advertisements.

## Features

- 🎨 **Apple-level minimalism** with futuristic AI aesthetics
- 🎭 **Glassmorphism design** with frosted cards and soft shadows
- 📱 **Fully responsive** design (desktop, tablet, mobile)
- ⚡ **Optimized for performance** with Next.js 14 App Router
- 🎬 **Smooth animations** powered by Framer Motion
- 🔍 **SEO optimized** with semantic HTML and meta tags
- 🎯 **Production-ready** code structure

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion**
- **Lucide React** (Icons)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
smart-ads/
├── app/
│   ├── layout.tsx          # Root layout with SEO metadata
│   ├── page.tsx            # Main landing page
│   └── globals.css         # Global styles and Tailwind
├── components/
│   ├── Navbar.tsx          # Sticky navigation bar
│   ├── Hero.tsx            # Hero section with CTAs
│   ├── Section.tsx         # Reusable section wrapper
│   ├── PricingCard.tsx     # Pricing card component
│   ├── FAQ.tsx             # FAQ accordion component
│   └── Footer.tsx          # Footer with links
├── public/                 # Static assets
└── package.json
```

## Customization

### Colors

Edit `tailwind.config.ts` to customize the color scheme:
- `primary`: Electric blue colors
- `cyan`: Soft cyan accents

### Content

All content is in `app/page.tsx`. Update:
- Section copy
- Pricing tiers
- FAQ items
- Testimonials
- Process steps

### SEO

Update metadata in `app/layout.tsx`:
- Title
- Description
- Open Graph tags
- Twitter cards

## Performance Optimizations

- ✅ Lazy-loaded images with `next/image`
- ✅ Optimized Framer Motion animations
- ✅ Semantic HTML structure
- ✅ Fast LCP (Largest Contentful Paint)
- ✅ Minimal JavaScript bundle

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is private and proprietary.

## Support

For questions or support, contact the development team.

