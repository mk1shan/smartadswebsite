'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Play } from 'lucide-react'
import Image from 'next/image'
import VideoModal from './VideoModal'

interface VideoThumbnailProps {
  thumbnail: string
  videoId?: string
  videoUrl?: string
  platform?: 'youtube' | 'vimeo' | 'self-hosted' | 'adobe-ccv' | 'google-drive'
  kpi?: string
  metric?: string
  className?: string
}

export default function VideoThumbnail({
  thumbnail,
  videoId,
  videoUrl,
  platform = 'youtube',
  kpi,
  metric,
  className = '',
}: VideoThumbnailProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <>
      <motion.div
        className={`group relative glass rounded-xl overflow-hidden aspect-video cursor-pointer ${className}`}
        whileHover={{ scale: 1.05, zIndex: 10 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setIsModalOpen(true)}
      >
        {/* Thumbnail Image - Optimized */}
        <div className="relative w-full h-full">
            <Image
              src={thumbnail}
              alt={kpi ? `${kpi} - ${metric || 'AI Video Ad'} | Smart Ads AI Video Production` : 'AI Video Ad by Smart Ads - AI Video Ads Studio'}
              fill
              className="object-cover"
              loading="lazy"
              sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              quality={85}
              title={kpi ? `${kpi} - ${metric || 'AI Video Ad'}` : 'AI Video Ad'}
            />
        </div>

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

        {/* Play button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            className="w-16 h-16 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg group-hover:bg-white transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Play size={24} className="text-primary-600 ml-1" fill="currentColor" />
          </motion.div>
        </div>

        {/* KPI overlay (shows on hover) */}
        {kpi && metric && (
          <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform bg-gradient-to-t from-black/80 to-transparent">
            <div className="text-white font-bold text-lg">{kpi}</div>
            <div className="text-white/80 text-sm">{metric}</div>
          </div>
        )}
      </motion.div>

      {/* Video Modal */}
      <VideoModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        videoId={videoId}
        videoUrl={videoUrl}
        platform={platform}
      />
    </>
  )
}

