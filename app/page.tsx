'use client'

import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Section from '@/components/Section'
import PricingCard from '@/components/PricingCard'
import FAQ from '@/components/FAQ'
import Footer from '@/components/Footer'
import VideoThumbnail from '@/components/VideoThumbnail'
import ProductVideoShowcase from '@/components/ProductVideoShowcase'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { 
  Zap, 
  DollarSign, 
  Clock, 
  Smartphone, 
  ShoppingBag, 
  User, 
  Rocket,
  Play,
  ArrowRight,
  CheckCircle,
  Star,
  Building2,
  Briefcase,
  Sparkles,
  Award,
  TrendingUp,
  Target,
  Globe,
  Video,
  ExternalLink
} from 'lucide-react'

export default function Home() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({ type: null, message: '' })
  const whyCards = [
    {
      icon: DollarSign,
      title: 'Cinematic Quality, Fraction of the Cost',
      description: 'Get Hollywood-level video ads without the Hollywood budget. Our AI-powered production delivers premium results at a fraction of traditional agency costs.',
    },
    {
      icon: Zap,
      title: 'Test 10 Ideas Before Others Launch One',
      description: 'Rapid iteration means you can test multiple concepts, angles, and messages simultaneously. Find what works faster than your competition.',
    },
    {
      icon: Clock,
      title: '24–72h Turnaround for Iterations',
      description: 'No more waiting weeks for revisions. Get new versions, A/B tests, and optimizations in days, not months. Stay agile and responsive.',
    },
    {
      icon: Smartphone,
      title: 'Social-First Formats for TikTok, Reels, YouTube, Ads',
      description: 'Every video is optimized for the platform it lives on. Vertical for TikTok, square for Instagram, horizontal for YouTube – all from one brief.',
    },
  ]

  const processSteps = [
    {
      step: '01',
      title: 'Share your product, goal and budget',
      description: 'Send us your product link, campaign objective, and budget. No lengthy briefs needed – we extract what matters.',
      caption: 'Avg. 24h response',
    },
    {
      step: '02',
      title: 'We design AI storyboards and visual style',
      description: 'Our team creates storyboards, selects visual direction, and aligns on creative approach before production begins.',
      caption: 'We handle everything',
    },
    {
      step: '03',
      title: 'We generate & edit your AI video ads',
      description: 'AI generates the footage, our editors polish it, add motion graphics, music, and ensure brand consistency.',
      caption: 'Avg. 48h delivery',
    },
    {
      step: '04',
      title: 'You launch, test, and we iterate',
      description: 'Deploy your ads, analyze performance, and share results. We scale what works with new variations and formats.',
      caption: 'Ongoing support',
    },
  ]

  const useCases = [
    {
      icon: ShoppingBag,
      title: 'E-commerce & DTC Brands',
      description: 'Product launches, seasonal campaigns, and retargeting ads that convert. Show your products in action with cinematic flair that stops the scroll.',
    },
    {
      icon: User,
      title: 'Coaches, Creators & Personal Brands',
      description: 'Build authority and trust with professional video content. Turn your expertise into engaging ads that grow your audience and drive sales.',
    },
    {
      icon: Rocket,
      title: 'Startups & SaaS Companies',
      description: 'Explain complex products simply. Demo videos, feature highlights, and case studies that make your SaaS irresistible to your target market.',
    },
  ]

  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Founder, DTC Brand',
      company: 'Luxe Beauty Co.',
      quote: 'We launched 3 AI creatives from Smart Ads and our cost-per-lead dropped 28% in week one. The quality is incredible.',
      rating: 5,
      image: '👩',
    },
    {
      name: 'Marcus Rodriguez',
      role: 'Marketing Director',
      company: 'TechFlow SaaS',
      quote: 'The speed is unmatched. We tested 8 different angles in 2 weeks. Traditional agencies would take 2 months for that.',
      rating: 5,
      image: '👨',
    },
    {
      name: 'Emma Thompson',
      role: 'Creator & Coach',
      company: 'Growth Academy',
      quote: 'Finally, video ads that look professional without breaking the bank. Smart Ads transformed our social media presence.',
      rating: 5,
      image: '👩',
    },
  ]

  const faqItems = [
    {
      question: 'Are AI videos allowed in ads?',
      answer: 'Yes, absolutely. Major platforms like Meta, Google, TikTok, and YouTube all allow AI-generated video content in ads. We ensure all content meets platform guidelines and best practices.',
    },
    {
      question: 'Do I need a script?',
      answer: 'Not required, but helpful. We can work from just a product link and goal, or you can provide a script, key messages, or reference videos. Our team handles the creative direction either way.',
    },
    {
      question: 'What about brand assets and logo?',
      answer: 'We can work with your existing brand guidelines, logos, colors, and fonts. If you don\'t have assets, we\'ll create a cohesive visual style that matches your brand identity.',
    },
    {
      question: 'How long does a project take?',
      answer: 'Initial delivery is typically 48-72 hours after brief approval. Revisions and iterations are 24-48 hours. Rush projects can be accommodated for an additional fee.',
    },
    {
      question: 'Can you match our existing brand style?',
      answer: 'Yes. Share your brand guidelines, previous ads, or reference materials, and we\'ll ensure visual consistency. Our AI adapts to your aesthetic, not the other way around.',
    },
    {
      question: 'What platforms do you support?',
      answer: 'We create videos optimized for Meta (Facebook, Instagram), TikTok, YouTube, LinkedIn, Snapchat, and programmatic ad platforms. Each video is formatted for its intended platform.',
    },
    {
      question: 'Do you offer revisions?',
      answer: 'Yes. All packages include revision rounds. We iterate until you\'re happy. Additional revisions beyond the included rounds are available at a per-revision rate.',
    },
    {
      question: 'Can I use the videos for organic content too?',
      answer: 'Absolutely. The videos we create work great for organic social posts, email campaigns, landing pages, and more. You own the rights to all content we deliver.',
    },
  ]

  return (
    <main className="min-h-screen" itemScope itemType="https://schema.org/ProfessionalService">
      <Navbar />
      <Hero />

      {/* About Section */}
      <Section id="about" background="white" itemScope itemType="https://schema.org/AboutPage">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4 px-4" itemProp="headline">
              About <span className="text-gradient">Smart Ads</span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto px-4" itemProp="description">
              We're a global AI video studio revolutionizing how brands create cinematic video advertisements.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 sm:gap-12 items-center">
            {/* Left: Story */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="glass rounded-xl sm:rounded-2xl p-6 sm:p-8">
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
                  The Future of Video Production is Here
                </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-4">
                  Smart Ads combines cutting-edge AI technology with human creativity to deliver Hollywood-quality video ads at a fraction of traditional production costs. Based in Sri Lanka, we serve brands, entrepreneurs, and agencies worldwide.
                </p>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-4">
                  We understand that great video ads aren't just about visuals – they're about storytelling, emotion, and results. That's why every video we create is optimized for performance, platform-specific, and designed to convert.
                </p>
                <div className="pt-4 border-t border-gray-200">
                  <p className="text-xs sm:text-sm text-gray-500 mb-2">CEO Portfolio:</p>
                  <a
                    href="https://www.behance.net/mudipakishan"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm sm:text-base text-primary-600 hover:text-primary-700 font-medium inline-flex items-center gap-2 transition-colors"
                  >
                    <ExternalLink size={16} />
                    <span>View CEO Behance Portfolio</span>
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Right: Stats & Values */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-2 gap-4 sm:gap-6">
                <div className="glass rounded-xl sm:rounded-2xl p-4 sm:p-6 text-center">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary-600 mb-2">100+</div>
                  <div className="text-xs sm:text-sm text-gray-600">AI Video Ads</div>
                </div>
                <div className="glass rounded-xl sm:rounded-2xl p-4 sm:p-6 text-center">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary-600 mb-2">24-72h</div>
                  <div className="text-xs sm:text-sm text-gray-600">Turnaround Time</div>
                </div>
                <div className="glass rounded-xl sm:rounded-2xl p-4 sm:p-6 text-center">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary-600 mb-2">100%</div>
                  <div className="text-xs sm:text-sm text-gray-600">AI-Powered</div>
                </div>
                <div className="glass rounded-xl sm:rounded-2xl p-4 sm:p-6 text-center">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary-600 mb-2">Global</div>
                  <div className="text-xs sm:text-sm text-gray-600">Reach</div>
                </div>
              </div>

              <div className="glass rounded-xl sm:rounded-2xl p-6 sm:p-8">
                <h4 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">What Makes Us Different</h4>
                <ul className="space-y-3">
                  {[
                    'AI-powered production that scales instantly',
                    'Cinematic quality without the Hollywood budget',
                    'Platform-optimized formats for every channel',
                    'Rapid iteration and A/B testing capabilities',
                    'Global team, local understanding',
                  ].map((item, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle className="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" />
                      <span className="text-sm sm:text-base text-gray-600">{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>

          {/* Mission Statement */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-12 sm:mt-16"
          >
            <div className="glass rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-10 text-center bg-gradient-to-br from-primary-50/50 to-cyan-50/30">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Our Mission
              </h3>
              <p className="text-base sm:text-lg md:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
                To democratize high-quality video advertising by making cinematic, conversion-focused video ads accessible to brands of all sizes – from startups to enterprises – through the power of AI and human creativity.
              </p>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Brands We Work With Section */}
      <Section id="brands" background="gradient">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-12"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4 px-4">
            Brands We <span className="text-gradient">Work With</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Trusted by leading brands and agencies across industries
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
          {[
            { name: 'Rolling and Action', icon: Video },
            { name: 'Men Power Tools', icon: Briefcase },
            { name: 'Ceylon Media Holdings', icon: Building2 },
            { name: 'DSI', icon: Target },
            { name: 'Coco Organic', icon: Sparkles },
            { name: 'Aussizz Group', icon: Globe },
            { name: 'Yalu Malu', icon: Award },
            { name: 'Juvois Media', icon: TrendingUp },
            { name: 'Selmo', icon: Rocket },
            { name: 'Joyel Digital', icon: Zap },
            { name: 'Shez Flex', icon: Star },
          ].map((brand, index) => {
            const Icon = brand.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9, rotateY: -15 }}
                whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ 
                  scale: 1.05, 
                  rotateY: 5,
                  z: 20
                }}
                className="glass rounded-xl sm:rounded-2xl p-4 sm:p-6 text-center hover:shadow-glow transition-all perspective-1000"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <motion.div
                  whileHover={{ rotateY: 10, rotateX: 5 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col items-center gap-3 sm:gap-4"
                >
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-primary rounded-xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity" />
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                      className="relative w-12 h-12 sm:w-14 sm:h-14 bg-gradient-primary rounded-xl flex items-center justify-center shadow-glow"
                    >
                      <Icon className="text-white w-6 h-6 sm:w-7 sm:h-7" />
                    </motion.div>
                  </div>
                  <div className="text-xs sm:text-sm md:text-base font-semibold text-gray-700 hover:text-primary-600 transition-colors leading-tight">
                    {brand.name}
                  </div>
                </motion.div>
              </motion.div>
            )
          })}
        </div>
      </Section>

      {/* Why AI Video Section */}
      <Section id="why" background="gradient">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4 px-4">
            Why AI Video with <span className="text-gradient">Smart Ads?</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Speed, cost, and scale – the three reasons smart brands choose AI video ads.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {whyCards.map((card, index) => {
            const Icon = card.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass rounded-xl sm:rounded-2xl p-4 sm:p-6 hover:shadow-glow transition-all"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-primary rounded-lg sm:rounded-xl flex items-center justify-center mb-3 sm:mb-4 shadow-glow">
                  <Icon className="text-white w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">{card.title}</h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{card.description}</p>
              </motion.div>
            )
          })}
        </div>
      </Section>

      {/* How It Works Section */}
      <Section id="process" background="white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4 px-4">
            How It <span className="text-gradient">Works</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            From brief to launch in days, not months. Here's our streamlined process.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {processSteps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative"
            >
              {index < processSteps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-primary-200 to-transparent -z-10" />
              )}
              <div className="glass rounded-xl sm:rounded-2xl p-4 sm:p-6 h-full">
                <div className="text-primary-500 font-bold text-xs sm:text-sm mb-2">{step.step}</div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3">{step.title}</h3>
                <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4 leading-relaxed">{step.description}</p>
                <div className="text-xs sm:text-sm text-primary-600 font-medium">{step.caption}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Work / Showreel Section */}
      <Section id="showreel" background="gradient">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-12"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4 px-4">
            Our <span className="text-gradient">Work</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-3 sm:mb-4 px-4">
            Smart Ads is a global remote AI studio creating video ads for brands worldwide.
          </p>
          <p className="text-sm sm:text-base text-gray-500 px-4">
            Real results from real campaigns. Hover to see performance metrics.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {[
            { 
              kpi: 'Parinamaya', 
              metric: 'Raavan Show Campaign Video',
              thumbnail: '/images/videos/parinamaya-thumbnail.jpg',
              videoId: 'Ix9NYoEWdEW', // Behance Adobe CCV video
              platform: 'adobe-ccv',
            },
            { 
              kpi: 'DSI Campaign', 
              metric: 'Campaign Video',
              thumbnail: '/images/videos/dsi.jpg', // Thumbnail image
              videoId: 'NkEpukMetPJ', // Behance Adobe CCV video
              platform: 'adobe-ccv',
            },
            { 
              kpi: 'Hayleys Solar', 
              metric: 'Lochi Video with Rolling and action Team',
              thumbnail: '/images/videos/lochi.jpg', // Thumbnail image
              videoId: 'Re46Z8v56dX', // Behance Adobe CCV video
              platform: 'adobe-ccv',
            },
            { 
              kpi: 'Men Power Tool', 
              metric: 'Campaign Video',
              thumbnail: '/images/videos/lion.png', // Thumbnail image
              videoId: 'ESzDk-UjzrJ', // Behance Adobe CCV video
              platform: 'adobe-ccv',
            },
            { 
              kpi: 'Coco Organic', 
              metric: 'Brand Video',
              thumbnail: '/images/videos/coconut.jpg', // Thumbnail image
              videoId: 'R4rr8ykra-D', // Behance Adobe CCV video
              platform: 'adobe-ccv',
            },
            { 
              kpi: 'Aussizz Group', 
              metric: 'Campaign Video',
              thumbnail: '/images/videos/ausi.jpg', // Thumbnail image
              videoId: 'U3wxjRZryK5', // Behance Adobe CCV video
              platform: 'adobe-ccv',
            },
            { 
              kpi: 'Rolling Ad Action', 
              metric: 'Munchee Savory Award Win Video',
              thumbnail: '/images/videos/hana.jpg', // Thumbnail image
              videoId: 'PqcycWz-_9x', // Behance Adobe CCV video
              platform: 'adobe-ccv',
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '100px' }}
              transition={{ duration: 0.3, delay: index * 0.03 }}
            >
              <VideoThumbnail
                thumbnail={item.thumbnail}
                videoId={item.videoId}
                platform={item.platform || 'youtube'}
                kpi={item.kpi}
                metric={item.metric}
              />
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Product Videos Section */}
      <Section id="products" background="white">
        <ProductVideoShowcase
          products={[
            {
              id: '1',
              title: 'Parinamaya',
              description: 'Raavan Show Campaign Video',
              thumbnail: '/images/videos/parinamaya-thumbnail.jpg',
              videoId: 'Ix9NYoEWdEW',
              platform: 'adobe-ccv',
              category: 'Campaign',
              kpi: 'Parinamaya',
              metric: 'Raavan Show Campaign Video',
            },
            {
              id: '2',
              title: 'DSI Campaign',
              description: 'Campaign Video',
              thumbnail: '/images/videos/dsi.jpg',
              videoId: 'NkEpukMetPJ',
              platform: 'adobe-ccv',
              category: 'Campaign',
              kpi: 'DSI Campaign',
              metric: 'Campaign Video',
            },
            {
              id: '3',
              title: 'Hayleys Solar',
              description: 'Lochi Video with Rolling and action Team',
              thumbnail: '/images/videos/lochi.jpg',
              videoId: 'Re46Z8v56dX',
              platform: 'adobe-ccv',
              category: 'Campaign',
              kpi: 'Hayleys Solar',
              metric: 'Lochi Video with Rolling and action Team',
            },
          ]}
          columns={3}
        />
      </Section>

      {/* Who We Help Section */}
      <Section id="use-cases" background="white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4 px-4">
            Who We <span className="text-gradient">Help</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            From solopreneurs to enterprise brands, we create video ads that convert.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {useCases.map((useCase, index) => {
            const Icon = useCase.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass rounded-xl sm:rounded-2xl p-6 sm:p-8 text-center"
              >
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-primary rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 shadow-glow">
                  <Icon className="text-white w-7 h-7 sm:w-9 sm:h-9" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">{useCase.title}</h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{useCase.description}</p>
              </motion.div>
            )
          })}
        </div>
      </Section>

      {/* Pricing Section */}
      <Section id="pricing" background="gradient">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4 px-4">
            Pricing That <span className="text-gradient">Depends on Your Idea</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Our pricing is customized based on your project needs. Starting from $499.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
          <PricingCard
            title="Starter"
            price="From $499"
            description="Perfect for solopreneurs testing AI video ads"
            features={[
              '1 video ad per month',
              'Up to 30 seconds',
              '2 revision rounds',
              '1 platform format',
              'Basic motion graphics',
              'Music & voiceover',
            ]}
            cta="Start Brief"
          />
          <PricingCard
            title="Growth"
            price="From $1,000"
            description="For brands scaling their video ad campaigns"
            features={[
              '1 min video',
              'Unlimited revisions',
              'All platform formats',
              'Advanced motion graphics',
              'Custom music & voiceover',
              'A/B test variations',
            ]}
            cta="Talk to Us"
            popular
          />
          <PricingCard
            title="Studio Partner"
            price="Custom"
            description="For agencies and high-volume brands"
            features={[
              'Unlimited video ads',
              'Any length',
              'Dedicated account manager',
              'Priority turnaround (24h)',
              'Custom brand templates',
              'White-label options',
              'Volume discounts',
            ]}
            cta="Contact Sales"
          />
        </div>
      </Section>

      {/* Testimonials Section */}
      <Section id="testimonials" background="white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4 px-4">
            What Our <span className="text-gradient">Clients Say</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass rounded-xl sm:rounded-2xl p-6 sm:p-8"
            >
              <div className="flex gap-1 mb-3 sm:mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="text-yellow-400 fill-yellow-400 w-4 h-4 sm:w-5 sm:h-5" />
                ))}
              </div>
              <p className="text-sm sm:text-base text-gray-700 mb-4 sm:mb-6 leading-relaxed italic">
                "{testimonial.quote}"
              </p>
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-primary rounded-full flex items-center justify-center text-white text-lg sm:text-xl">
                  {testimonial.image}
                </div>
                <div>
                  <div className="font-semibold text-sm sm:text-base text-gray-900">{testimonial.name}</div>
                  <div className="text-xs sm:text-sm text-gray-600">
                    {testimonial.role}, {testimonial.company}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* FAQ Section */}
      <Section id="faq" background="gradient">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4 px-4">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Everything you need to know about working with Smart Ads.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <FAQ items={faqItems} />
        </div>
      </Section>

      {/* Final CTA Section */}
      <Section id="cta" background="white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="glass rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 lg:p-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 px-4">
              Ready to See Your Product in an{' '}
              <span className="text-gradient">AI Video Ad?</span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-6 sm:mb-8 max-w-2xl mx-auto px-4">
              Send us your brief – we'll send back a concept, visual direction and price within 24 hours.
            </p>

            <form 
              className="max-w-2xl mx-auto space-y-3 sm:space-y-4 px-4"
              onSubmit={async (e) => {
                e.preventDefault()
                setIsSubmitting(true)
                setSubmitStatus({ type: null, message: '' })

                const formData = new FormData(e.target as HTMLFormElement)
                const data = {
                  name: formData.get('name'),
                  email: formData.get('email'),
                  brandName: formData.get('brandName'),
                  goal: formData.get('goal'),
                  message: formData.get('message'),
                }

                try {
                  const response = await fetch('/api/contact', {
                    method: 'POST',
                    headers: {
                      'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(data),
                  })

                  const result = await response.json()

                  if (response.ok) {
                    setSubmitStatus({ 
                      type: 'success', 
                      message: 'Brief sent successfully! We\'ll get back to you within 24 hours.' 
                    })
                    ;(e.target as HTMLFormElement).reset()
                  } else {
                    setSubmitStatus({ 
                      type: 'error', 
                      message: result.error || 'Failed to send brief. Please try again.' 
                    })
                  }
                } catch (error) {
                  setSubmitStatus({ 
                    type: 'error', 
                    message: 'Failed to send brief. Please email us directly at info@smartadsglobal.com' 
                  })
                } finally {
                  setIsSubmitting(false)
                }
              }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  className="w-full px-4 sm:px-6 py-3 sm:py-4 rounded-lg sm:rounded-xl border-2 border-gray-200 focus:border-primary-500 focus:outline-none transition-colors text-sm sm:text-base"
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  className="w-full px-4 sm:px-6 py-3 sm:py-4 rounded-lg sm:rounded-xl border-2 border-gray-200 focus:border-primary-500 focus:outline-none transition-colors text-sm sm:text-base"
                  required
                />
              </div>
              <input
                type="text"
                name="brandName"
                placeholder="Brand Name"
                className="w-full px-4 sm:px-6 py-3 sm:py-4 rounded-lg sm:rounded-xl border-2 border-gray-200 focus:border-primary-500 focus:outline-none transition-colors text-sm sm:text-base"
                required
              />
              <select
                name="goal"
                className="w-full px-4 sm:px-6 py-3 sm:py-4 rounded-lg sm:rounded-xl border-2 border-gray-200 focus:border-primary-500 focus:outline-none transition-colors text-sm sm:text-base"
                required
              >
                <option value="">Select Main Goal</option>
                <option value="Brand Awareness">Brand Awareness</option>
                <option value="Drive Website Traffic">Drive Website Traffic</option>
                <option value="Increase Conversions">Increase Conversions</option>
                <option value="Generate Leads">Generate Leads</option>
                <option value="Boost Sales">Boost Sales</option>
                <option value="Other">Other</option>
              </select>
              <textarea
                name="message"
                placeholder="Your Brief / Message"
                rows={4}
                className="w-full px-4 sm:px-6 py-3 sm:py-4 rounded-lg sm:rounded-xl border-2 border-gray-200 focus:border-primary-500 focus:outline-none transition-colors text-sm sm:text-base resize-none"
                required
              />
              {submitStatus.type && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-4 rounded-lg ${
                    submitStatus.type === 'success'
                      ? 'bg-green-50 text-green-800 border border-green-200'
                      : 'bg-red-50 text-red-800 border border-red-200'
                  }`}
                >
                  <p className="text-sm sm:text-base">{submitStatus.message}</p>
                </motion.div>
              )}
              <motion.button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-primary text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-sm sm:text-base md:text-lg shadow-lg hover:shadow-glow transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                whileHover={!isSubmitting ? { scale: 1.02 } : {}}
                whileTap={!isSubmitting ? { scale: 0.98 } : {}}
              >
                {isSubmitting ? 'Sending...' : 'Send Brief'}
                {!isSubmitting && <ArrowRight size={18} className="sm:w-5 sm:h-5" />}
              </motion.button>
            </form>
          </div>
        </motion.div>
      </Section>

      <Footer />
    </main>
  )
}

