'use client'

import { motion } from 'framer-motion'

export default function WavePattern({ className = '' }: { className?: string }) {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="waveGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(33, 150, 243, 0.2)" stopOpacity="0.5" />
            <stop offset="50%" stopColor="rgba(0, 188, 212, 0.25)" stopOpacity="0.6" />
            <stop offset="100%" stopColor="rgba(33, 150, 243, 0.2)" stopOpacity="0.4" />
          </linearGradient>
          <linearGradient id="waveGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(0, 188, 212, 0.15)" stopOpacity="0.4" />
            <stop offset="50%" stopColor="rgba(33, 150, 243, 0.2)" stopOpacity="0.5" />
            <stop offset="100%" stopColor="rgba(0, 188, 212, 0.15)" stopOpacity="0.3" />
          </linearGradient>
          <linearGradient id="waveGradient3" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255, 255, 255, 0.7)" stopOpacity="0.6" />
            <stop offset="50%" stopColor="rgba(230, 240, 255, 0.6)" stopOpacity="0.7" />
            <stop offset="100%" stopColor="rgba(200, 230, 255, 0.5)" stopOpacity="0.5" />
          </linearGradient>
        </defs>
        
        {/* Wave 1 */}
        <motion.path
          d="M0,400 Q150,350 300,400 T600,400 T900,400 T1200,400 L1200,800 L0,800 Z"
          fill="url(#waveGradient1)"
          initial={{ d: "M0,400 Q150,350 300,400 T600,400 T900,400 T1200,400 L1200,800 L0,800 Z" }}
          animate={{
            d: [
              "M0,400 Q150,350 300,400 T600,400 T900,400 T1200,400 L1200,800 L0,800 Z",
              "M0,400 Q150,450 300,400 T600,400 T900,400 T1200,400 L1200,800 L0,800 Z",
              "M0,400 Q150,350 300,400 T600,400 T900,400 T1200,400 L1200,800 L0,800 Z",
            ],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        
        {/* Wave 2 */}
        <motion.path
          d="M0,500 Q200,450 400,500 T800,500 T1200,500 L1200,800 L0,800 Z"
          fill="url(#waveGradient2)"
          initial={{ d: "M0,500 Q200,450 400,500 T800,500 T1200,500 L1200,800 L0,800 Z" }}
          animate={{
            d: [
              "M0,500 Q200,450 400,500 T800,500 T1200,500 L1200,800 L0,800 Z",
              "M0,500 Q200,550 400,500 T800,500 T1200,500 L1200,800 L0,800 Z",
              "M0,500 Q200,450 400,500 T800,500 T1200,500 L1200,800 L0,800 Z",
            ],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
        />
        
        {/* Wave 3 - Top accent */}
        <motion.path
          d="M0,200 Q100,150 200,200 T400,200 T600,200 T800,200 T1000,200 T1200,200 L1200,0 L0,0 Z"
          fill="url(#waveGradient3)"
          initial={{ d: "M0,200 Q100,150 200,200 T400,200 T600,200 T800,200 T1000,200 T1200,200 L1200,0 L0,0 Z" }}
          animate={{
            d: [
              "M0,200 Q100,150 200,200 T400,200 T600,200 T800,200 T1000,200 T1200,200 L1200,0 L0,0 Z",
              "M0,200 Q100,250 200,200 T400,200 T600,200 T800,200 T1000,200 T1200,200 L1200,0 L0,0 Z",
              "M0,200 Q100,150 200,200 T400,200 T600,200 T800,200 T1000,200 T1200,200 L1200,0 L0,0 Z",
            ],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 2,
          }}
        />
      </svg>
    </div>
  )
}

