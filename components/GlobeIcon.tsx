'use client'

import { motion } from 'framer-motion'

export default function GlobeIcon({ className = '' }: { className?: string }) {
  return (
    <motion.div
      className={`relative ${className}`}
      animate={{
        rotate: [0, 360],
      }}
      transition={{
        duration: 20,
        repeat: Infinity,
        ease: 'linear',
      }}
    >
      <svg
        viewBox="0 0 200 200"
        className="w-full h-full"
        style={{ filter: 'drop-shadow(0 10px 30px rgba(33, 150, 243, 0.3))' }}
      >
        <defs>
          <linearGradient id="globeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255, 255, 255, 0.95)" />
            <stop offset="50%" stopColor="rgba(230, 240, 255, 0.9)" />
            <stop offset="100%" stopColor="rgba(200, 230, 255, 0.85)" />
          </linearGradient>
        </defs>
        
        {/* Globe base circle */}
        <circle
          cx="100"
          cy="100"
          r="90"
          fill="url(#globeGradient)"
          opacity="0.95"
        />
        
        {/* Latitude lines */}
        <ellipse
          cx="100"
          cy="100"
          rx="90"
          ry="30"
          fill="none"
          stroke="rgba(33, 150, 243, 0.5)"
          strokeWidth="1.5"
        />
        <ellipse
          cx="100"
          cy="100"
          rx="90"
          ry="50"
          fill="none"
          stroke="rgba(33, 150, 243, 0.4)"
          strokeWidth="1.5"
        />
        <ellipse
          cx="100"
          cy="100"
          rx="90"
          ry="70"
          fill="none"
          stroke="rgba(33, 150, 243, 0.4)"
          strokeWidth="1.5"
        />
        
        {/* Longitude lines */}
        <ellipse
          cx="100"
          cy="100"
          rx="30"
          ry="90"
          fill="none"
          stroke="rgba(33, 150, 243, 0.5)"
          strokeWidth="1.5"
        />
        <ellipse
          cx="100"
          cy="100"
          rx="50"
          ry="90"
          fill="none"
          stroke="rgba(33, 150, 243, 0.4)"
          strokeWidth="1.5"
        />
        <ellipse
          cx="100"
          cy="100"
          rx="70"
          ry="90"
          fill="none"
          stroke="rgba(33, 150, 243, 0.4)"
          strokeWidth="1.5"
        />
        
        {/* Continents - simplified shapes */}
        <path
          d="M 60 80 Q 70 70 80 75 Q 90 80 95 85 Q 100 90 105 95 Q 110 100 105 110 Q 100 115 95 110 Q 90 105 85 100 Q 80 95 75 90 Q 70 85 65 85 Z"
          fill="rgba(255, 255, 255, 0.9)"
          opacity="0.95"
        />
        <path
          d="M 110 75 Q 120 70 130 75 Q 140 80 145 85 Q 150 90 145 100 Q 140 110 135 115 Q 130 120 125 115 Q 120 110 115 105 Q 110 100 110 90 Z"
          fill="rgba(255, 255, 255, 0.9)"
          opacity="0.95"
        />
        <path
          d="M 50 110 Q 55 105 60 110 Q 65 115 70 120 Q 75 125 70 135 Q 65 140 60 135 Q 55 130 50 125 Z"
          fill="rgba(255, 255, 255, 0.9)"
          opacity="0.95"
        />
      </svg>
    </motion.div>
  )
}

