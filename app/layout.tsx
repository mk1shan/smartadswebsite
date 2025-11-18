import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://smartadsglobal.com'),
  title: {
    default: 'Smart Ads | #1 AI Video Ads Studio | AI Video Production Company',
    template: '%s | Smart Ads - AI Video Ads Studio'
  },
  description: 'World\'s #1 AI video ads studio. Create cinematic, high-converting AI video ads in 24-72 hours. AI video production for TikTok, Instagram, YouTube, Facebook ads. 100+ AI video ads created. Starting from $499.',
  keywords: [
    'AI video ads',
    'AI video production',
    'AI video ads studio',
    'AI video marketing',
    'AI video advertising',
    'AI video ads company',
    'AI video ads agency',
    'AI video creation',
    'AI video generator',
    'AI video maker',
    'AI video ads service',
    'AI video production company',
    'AI video ads platform',
    'AI video ads tool',
    'AI video ads software',
    'AI video ads creator',
    'AI video ads generator',
    'AI video ads maker',
    'AI video ads production',
    'AI video ads studio',
    'AI video ads agency',
    'AI video ads service',
    'AI video ads company',
    'AI video ads platform',
    'AI video ads tool',
    'AI video ads software',
    'AI video ads creator',
    'AI video ads generator',
    'AI video ads maker',
    'AI video ads production',
    'cinematic video ads',
    'video advertising',
    'video marketing',
    'video production',
    'video ads',
    'video ad creation',
    'video ad production',
    'video ad agency',
    'video ad studio',
    'video ad company',
    'video ad service',
    'TikTok video ads',
    'Instagram video ads',
    'YouTube video ads',
    'Facebook video ads',
    'social media video ads',
    'video ad campaign',
    'video ad marketing',
    'video ad production',
    'video ad creation',
    'video ad agency',
    'video ad studio',
    'video ad company',
    'video ad service',
    'AI powered video ads',
    'AI generated video ads',
    'AI created video ads',
    'AI video ads for brands',
    'AI video ads for businesses',
    'AI video ads for startups',
    'AI video ads for ecommerce',
    'AI video ads for DTC brands',
    'AI video ads for SaaS',
    'AI video ads for coaches',
    'AI video ads for agencies',
    'AI video ads for entrepreneurs',
    'AI video ads for online businesses',
    'AI video ads for global brands',
    'AI video ads worldwide',
    'AI video ads global',
    'AI video ads international',
    'AI video ads Sri Lanka',
    'AI video ads studio Sri Lanka',
    'AI video production Sri Lanka',
    'video ads Sri Lanka',
    'video production Sri Lanka',
    'video marketing Sri Lanka',
    'video advertising Sri Lanka',
    'video ad agency Sri Lanka',
    'video ad studio Sri Lanka',
    'video ad company Sri Lanka',
    'video ad service Sri Lanka',
    'AI video ads pricing',
    'AI video ads cost',
    'AI video ads price',
    'AI video ads rates',
    'AI video ads packages',
    'AI video ads plans',
    'AI video ads pricing plans',
    'AI video ads service pricing',
    'AI video ads company pricing',
    'AI video ads agency pricing',
    'AI video ads studio pricing',
    'affordable AI video ads',
    'cheap AI video ads',
    'budget AI video ads',
    'low cost AI video ads',
    'inexpensive AI video ads',
    'AI video ads starting from $499',
    'AI video ads from $499',
    'AI video ads $499',
    'AI video ads $1000',
    'AI video ads pricing from $499',
    'AI video ads cost from $499',
    'AI video ads price from $499',
    'AI video ads rates from $499',
    'AI video ads packages from $499',
    'AI video ads plans from $499',
    'AI video ads service pricing from $499',
    'AI video ads company pricing from $499',
    'AI video ads agency pricing from $499',
    'AI video ads studio pricing from $499',
    'affordable AI video ads from $499',
    'cheap AI video ads from $499',
    'budget AI video ads from $499',
    'low cost AI video ads from $499',
    'inexpensive AI video ads from $499',
  ].join(', '),
  authors: [{ name: 'Smart Ads', url: 'https://smartadsglobal.com' }],
  creator: 'Smart Ads',
  publisher: 'Smart Ads',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: '/logo/logo.jpg',
    shortcut: '/logo/logo.jpg',
    apple: '/logo/logo.jpg',
  },
  openGraph: {
    title: 'Smart Ads | #1 AI Video Ads Studio | AI Video Production Company',
    description: 'World\'s #1 AI video ads studio. Create cinematic, high-converting AI video ads in 24-72 hours. AI video production for TikTok, Instagram, YouTube, Facebook ads. Starting from $499.',
    url: 'https://smartadsglobal.com',
    siteName: 'Smart Ads',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/logo/logo.jpg',
        width: 1200,
        height: 630,
        alt: 'Smart Ads - AI Video Ads Studio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Smart Ads | #1 AI Video Ads Studio',
    description: 'World\'s #1 AI video ads studio. Create cinematic, high-converting AI video ads in 24-72 hours. Starting from $499.',
    images: ['/logo/logo.jpg'],
    creator: '@smartads',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://smartadsglobal.com',
  },
  verification: {
    // Add your verification codes here when available
    // google: 'your-google-verification-code',
    // yandex: 'your-yandex-verification-code',
    // yahoo: 'your-yahoo-verification-code',
  },
  category: 'AI Video Production, Video Advertising, Video Marketing',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Smart Ads',
    alternateName: 'Smart Ads Global',
    url: 'https://smartadsglobal.com',
    logo: 'https://smartadsglobal.com/logo/logo.jpg',
    description: 'World\'s #1 AI video ads studio. Create cinematic, high-converting AI video ads in 24-72 hours. AI video production for TikTok, Instagram, YouTube, Facebook ads.',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'LK',
      addressLocality: 'Sri Lanka',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+94-74-281-6779',
      contactType: 'Customer Service',
      email: 'info@smartadsglobal.com',
      availableLanguage: ['English'],
    },
    sameAs: [
      'https://www.facebook.com/share/1Fq5txCWMQ/',
      'https://www.instagram.com/smartads245',
      'https://www.tiktok.com/@smartads321',
      'https://www.behance.net/mudipakishan',
    ],
    priceRange: '$$',
    areaServed: 'Worldwide',
    serviceType: [
      'AI Video Production',
      'AI Video Ads Creation',
      'Video Advertising',
      'Video Marketing',
      'Social Media Video Ads',
      'TikTok Video Ads',
      'Instagram Video Ads',
      'YouTube Video Ads',
      'Facebook Video Ads',
    ],
    offers: {
      '@type': 'Offer',
      price: '499',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      priceValidUntil: '2025-12-31',
      url: 'https://smartadsglobal.com#pricing',
    },
  }

  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Smart Ads',
    url: 'https://smartadsglobal.com',
    logo: 'https://smartadsglobal.com/logo/logo.jpg',
    description: 'World\'s #1 AI video ads studio creating cinematic, high-converting video advertisements.',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+94-74-281-6779',
      contactType: 'Customer Service',
      email: 'info@smartadsglobal.com',
    },
    sameAs: [
      'https://www.facebook.com/share/1Fq5txCWMQ/',
      'https://www.instagram.com/smartads245',
      'https://www.tiktok.com/@smartads321',
      'https://www.behance.net/mudipakishan',
    ],
  }

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Smart Ads',
    alternateName: 'Smart Ads Global',
    url: 'https://smartadsglobal.com',
    description: 'World\'s #1 AI video ads studio. Create cinematic, high-converting AI video ads in 24-72 hours.',
    inLanguage: 'en-US',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://smartadsglobal.com/?s={search_term_string}',
      },
      'query-input': 'required name=search_term_string',
    },
  }

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Are AI videos allowed in ads?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, absolutely. Major platforms like Meta, Google, TikTok, and YouTube all allow AI-generated video content in ads. We ensure all content meets platform guidelines and best practices.',
        },
      },
      {
        '@type': 'Question',
        name: 'What platforms do you create videos for?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'We create videos optimized for Meta (Facebook, Instagram), TikTok, YouTube, LinkedIn, Snapchat, and programmatic ad platforms. Each video is formatted for its intended platform.',
        },
      },
      {
        '@type': 'Question',
        name: 'Can I use the videos for organic content too?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Absolutely. The videos we create work great for organic social posts, email campaigns, landing pages, and more. You own the rights to all content we deliver.',
        },
      },
    ],
  }

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
        <link rel="canonical" href="https://smartadsglobal.com" />
        <meta name="geo.region" content="LK" />
        <meta name="geo.placename" content="Sri Lanka" />
        <meta name="language" content="English" />
        <meta name="revisit-after" content="7 days" />
        <meta name="distribution" content="global" />
        <meta name="rating" content="general" />
        
        {/* AI/LLM Crawler Optimization */}
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <meta name="googlebot" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <meta name="bingbot" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        
        {/* AI Model Crawler Instructions - robots.txt handles actual crawling permissions */}
        <meta name="ai-crawler" content="allow" />
        <meta name="ai-indexing" content="enabled" />
        
        {/* AI-Friendly Metadata */}
        <meta name="ai-content" content="AI video ads, AI video production, AI video marketing, AI video advertising, video ads creation, video production services" />
        <meta name="topic" content="AI Video Production, Video Advertising, Video Marketing, AI Video Ads, Video Creation" />
        <meta name="subject" content="AI Video Ads Studio - Professional AI Video Production Services" />
        <meta name="classification" content="Business, Technology, Marketing, Video Production, AI Services" />
        <meta name="coverage" content="Worldwide" />
        <meta name="target" content="all" />
        
        {/* Structured Content for AI */}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Smart Ads" />
        <meta property="article:author" content="Smart Ads" />
        <meta property="article:publisher" content="Smart Ads" />
        
        {/* Additional AI Crawler Hints */}
        <meta name="format-detection" content="telephone=no" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  )
}

