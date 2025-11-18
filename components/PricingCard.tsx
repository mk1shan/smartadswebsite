'use client'

import { motion } from 'framer-motion'
import { Check, ArrowRight } from 'lucide-react'

interface PricingCardProps {
  title: string
  price: string
  description: string
  features: string[]
  cta: string
  popular?: boolean
}

export default function PricingCard({
  title,
  price,
  description,
  features,
  cta,
  popular = false,
}: PricingCardProps) {
  return (
    <motion.div
      className={`relative glass rounded-xl sm:rounded-2xl p-6 sm:p-8 ${
        popular ? 'ring-2 ring-primary-500 shadow-glow' : ''
      }`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
    >
      {popular && (
        <div className="absolute -top-3 sm:-top-4 left-1/2 transform -translate-x-1/2">
          <span className="bg-gradient-primary text-white px-3 sm:px-4 py-1 rounded-full text-xs sm:text-sm font-semibold">
            Most Popular
          </span>
        </div>
      )}

      <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6">{description}</p>

      <div className="mb-4 sm:mb-6">
        <span className="text-3xl sm:text-4xl font-bold text-gray-900">{price}</span>
      </div>

      <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-2 sm:gap-3">
            <Check className="text-primary-500 flex-shrink-0 mt-0.5 w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-sm sm:text-base text-gray-700">{feature}</span>
          </li>
        ))}
      </ul>

      <motion.a
        href="#cta"
        className={`block w-full text-center py-3 rounded-full font-semibold transition-all ${
          popular
            ? 'bg-gradient-primary text-white shadow-lg hover:shadow-glow'
            : 'glass border-2 border-primary-200 text-primary-700 hover:border-primary-400'
        }`}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {cta}
      </motion.a>
    </motion.div>
  )
}

