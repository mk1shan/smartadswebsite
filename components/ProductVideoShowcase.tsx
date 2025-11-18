'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import VideoThumbnail from './VideoThumbnail'
import Image from 'next/image'

interface ProductVideo {
  id: string
  title: string
  description?: string
  thumbnail: string
  videoId?: string // YouTube/Vimeo video ID
  videoUrl?: string // Direct video URL (if self-hosted)
  platform?: 'youtube' | 'vimeo' | 'self-hosted' | 'adobe-ccv' | 'google-drive'
  category?: string
  kpi?: string
  metric?: string
}

interface ProductVideoShowcaseProps {
  products: ProductVideo[]
  columns?: 2 | 3 | 4
  showTitle?: boolean
}

export default function ProductVideoShowcase({
  products,
  columns = 3,
  showTitle = true,
}: ProductVideoShowcaseProps) {
  const gridCols = {
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4',
  }

  return (
    <div className="w-full">
      {showTitle && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-12"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4 px-4">
            Our <span className="text-gradient">Product Videos</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            High-converting video ads created with AI. Click to watch full videos.
          </p>
        </motion.div>
      )}

      <div className={`grid ${gridCols[columns]} gap-4 sm:gap-6`}>
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group"
          >
            <div className="glass rounded-xl sm:rounded-2xl overflow-hidden hover:shadow-glow transition-all">
              {/* Video Thumbnail */}
              <VideoThumbnail
                thumbnail={product.thumbnail}
                videoId={product.videoId}
                videoUrl={product.videoUrl}
                platform={product.platform || 'youtube'}
                kpi={product.kpi}
                metric={product.metric}
                className="w-full"
              />

              {/* Product Info */}
              <div className="p-4 sm:p-6">
                {product.category && (
                  <span className="text-xs font-semibold text-primary-600 uppercase tracking-wide mb-2 block">
                    {product.category}
                  </span>
                )}
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                  {product.title}
                </h3>
                {product.description && (
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    {product.description}
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

