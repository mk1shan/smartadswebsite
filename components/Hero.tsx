'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Video, Sparkles, Zap, Film, PlayCircle } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-white">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-primary-50/10 to-cyan-50/5" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 md:pt-32 pb-12 sm:pb-16 md:pb-20 w-full">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-20 items-center min-h-[70vh] sm:min-h-[80vh] lg:min-h-[85vh]">
          {/* Left Section - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6 sm:space-y-8 lg:space-y-10"
          >
            {/* Headline - Smaller */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight tracking-tight">
              AI-Powered Video Ads{' '}
              <span className="text-gradient">That Look Like They Cost a Fortune.</span>
            </h1>

            {/* Description - Smaller */}
            <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed max-w-xl font-light">
              Turn your product into cinematic, high-converting video ads for global audiences – in days, not months.
            </p>

            {/* CTAs - Smaller */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2 sm:pt-4">
              <motion.a
                href="#cta"
                className="group bg-gray-900 text-white px-6 sm:px-8 py-3 sm:py-3.5 rounded-full font-semibold text-sm sm:text-base hover:bg-gray-800 transition-all duration-200 flex items-center justify-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Book AI Video Call
                <ArrowRight size={16} className="sm:w-[18px] sm:h-[18px] group-hover:translate-x-1 transition-transform" />
              </motion.a>
              <motion.a
                href="#showreel"
                className="bg-white border-2 border-gray-200 text-gray-700 px-6 sm:px-8 py-3 sm:py-3.5 rounded-full font-semibold text-sm sm:text-base hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 flex items-center justify-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Watch Showreel
              </motion.a>
            </div>

            {/* Trust Bar - Smaller */}
            <div className="pt-6 sm:pt-8 border-t border-gray-200">
              <p className="text-xs sm:text-sm text-gray-500 mb-3 sm:mb-4 font-medium">
                Used by creators & brands worldwide
              </p>
              <div className="flex flex-wrap items-center gap-4 sm:gap-6 lg:gap-8 opacity-60">
                {['Rolling and Action', 'DSI', 'Coco Organic', 'Aussizz Group'].map((brand, i) => (
                  <div key={i} className="text-gray-400 font-semibold text-xs sm:text-sm">
                    {brand}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Section - 3D Icons & Visual Elements */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] flex items-center justify-center mt-8 lg:mt-0"
          >
            {/* Main 3D Icons Container */}
            <div className="relative w-full h-full max-w-lg mx-auto">
              {/* Large Center Icon - Video */}
              <motion.div
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10"
                animate={{
                  y: [0, -20, 0],
                  rotateY: [0, 10, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 bg-gradient-primary rounded-2xl sm:rounded-3xl flex items-center justify-center shadow-2xl">
                  <Video className="text-white w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-12 lg:h-12" />
                </div>
              </motion.div>

              {/* Top Right - Sparkles Icon */}
              <motion.div
                className="absolute top-10 sm:top-16 md:top-20 right-4 sm:right-6 md:right-8"
                animate={{
                  y: [0, -15, 0],
                  rotateZ: [0, 15, 0],
                  rotateY: [0, 20, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 0.5,
                }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 bg-cyan-400 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-xl">
                  <Sparkles className="text-white w-4 h-4 sm:w-6 sm:h-6 md:w-8 md:h-8" />
                </div>
              </motion.div>

              {/* Top Left - Zap Icon */}
              <motion.div
                className="absolute top-12 sm:top-20 md:top-24 left-4 sm:left-6 md:left-8"
                animate={{
                  y: [0, 15, 0],
                  rotateZ: [0, -15, 0],
                  rotateX: [0, 15, 0],
                }}
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 1,
                }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-18 md:h-18 bg-primary-500 rounded-lg sm:rounded-xl flex items-center justify-center shadow-xl">
                  <Zap className="text-white w-4 h-4 sm:w-5 sm:h-5 md:w-7 md:h-7" />
                </div>
              </motion.div>

              {/* Bottom Right - Film Icon */}
              <motion.div
                className="absolute bottom-12 sm:bottom-20 md:bottom-24 right-6 sm:right-10 md:right-12"
                animate={{
                  y: [0, -12, 0],
                  rotateY: [0, -20, 0],
                  rotateZ: [0, 10, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 0.8,
                }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="w-14 h-14 sm:w-18 sm:h-18 md:w-22 md:h-22 bg-gradient-to-br from-primary-400 to-cyan-400 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-xl">
                  <Film className="text-white w-5 h-5 sm:w-7 sm:h-7 md:w-9 md:h-9" />
                </div>
              </motion.div>

              {/* Bottom Left - Play Icon */}
              <motion.div
                className="absolute bottom-10 sm:bottom-16 md:bottom-20 left-6 sm:left-10 md:left-12"
                animate={{
                  y: [0, 12, 0],
                  rotateX: [0, -15, 0],
                  rotateY: [0, 15, 0],
                }}
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 1.2,
                }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 bg-primary-600 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-xl">
                  <PlayCircle className="text-white w-4 h-4 sm:w-6 sm:h-6 md:w-8 md:h-8" />
                </div>
              </motion.div>

              {/* Connecting Lines - Subtle */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
                <motion.line
                  x1="50%"
                  y1="50%"
                  x2="80%"
                  y2="20%"
                  stroke="url(#gradient)"
                  strokeWidth="2"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2, delay: 1 }}
                />
                <motion.line
                  x1="50%"
                  y1="50%"
                  x2="20%"
                  y2="25%"
                  stroke="url(#gradient)"
                  strokeWidth="2"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2, delay: 1.2 }}
                />
                <motion.line
                  x1="50%"
                  y1="50%"
                  x2="75%"
                  y2="75%"
                  stroke="url(#gradient)"
                  strokeWidth="2"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2, delay: 1.4 }}
                />
                <motion.line
                  x1="50%"
                  y1="50%"
                  x2="25%"
                  y2="70%"
                  stroke="url(#gradient)"
                  strokeWidth="2"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2, delay: 1.6 }}
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#2196F3" stopOpacity="0.5" />
                    <stop offset="100%" stopColor="#00BCD4" stopOpacity="0.5" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
