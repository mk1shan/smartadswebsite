'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface SectionProps {
  id?: string
  children: ReactNode
  className?: string
  background?: 'white' | 'gradient' | 'glass'
}

export default function Section({ id, children, className = '', background = 'white' }: SectionProps) {
  const bgClasses = {
    white: 'bg-white',
    gradient: 'bg-gradient-light-blue',
    glass: 'glass',
  }

  return (
    <section
      id={id}
      className={`relative py-12 sm:py-16 md:py-20 lg:py-28 ${bgClasses[background]} ${className}`}
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  )
}

