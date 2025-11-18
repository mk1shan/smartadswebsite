'use client'

import { motion } from 'framer-motion'

interface GlassPanelProps {
  className?: string
  count?: number
}

export default function GlassPanels({ className = '', count = 5 }: GlassPanelProps) {
  const panels = Array.from({ length: count }, (_, i) => i)

  return (
    <div className={`relative w-full h-full ${className}`}>
      {panels.map((index) => (
        <motion.div
          key={index}
          className="absolute"
          style={{
            left: `${20 + index * 15}%`,
            top: `${10 + index * 5}%`,
            width: '8%',
            height: '60%',
            background: `linear-gradient(135deg, 
              rgba(255, 182, 193, 0.3) 0%, 
              rgba(173, 216, 230, 0.4) 50%,
              rgba(135, 206, 250, 0.3) 100%)`,
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            borderRadius: '12px',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            boxShadow: `
              0 8px 32px 0 rgba(31, 38, 135, 0.15),
              inset 0 1px 0 rgba(255, 255, 255, 0.4)
            `,
            transform: `perspective(1000px) rotateY(${-15 + index * 3}deg) rotateX(${5 - index * 2}deg)`,
            transformOrigin: 'center center',
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{
            opacity: [0.7, 0.9, 0.7],
            y: [0, -10, 0],
            rotateY: [-15 + index * 3, -12 + index * 3, -15 + index * 3],
          }}
          transition={{
            duration: 4 + index * 0.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: index * 0.3,
          }}
        >
          {/* Inner glow */}
          <div
            className="absolute inset-0 rounded-[12px]"
            style={{
              background: `linear-gradient(135deg, 
                rgba(255, 255, 255, 0.1) 0%, 
                transparent 50%,
                rgba(33, 150, 243, 0.1) 100%)`,
            }}
          />
        </motion.div>
      ))}
      
      {/* Soft shadows on ground */}
      {panels.map((index) => (
        <motion.div
          key={`shadow-${index}`}
          className="absolute"
          style={{
            left: `${20 + index * 15}%`,
            top: `${70 + index * 5}%`,
            width: '8%',
            height: '20%',
            background: `linear-gradient(to bottom, 
              rgba(33, 150, 243, 0.1) 0%, 
              rgba(0, 188, 212, 0.08) 50%,
              transparent 100%)`,
            borderRadius: '50%',
            transform: `perspective(1000px) rotateX(75deg) scaleX(${1.5 + index * 0.1})`,
            filter: 'blur(15px)',
            opacity: 0.4,
          }}
          animate={{
            opacity: [0.3, 0.5, 0.3],
            scaleX: [1.5 + index * 0.1, 1.6 + index * 0.1, 1.5 + index * 0.1],
          }}
          transition={{
            duration: 4 + index * 0.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: index * 0.3,
          }}
        />
      ))}
    </div>
  )
}

