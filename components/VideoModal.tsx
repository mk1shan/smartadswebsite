'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Loader2 } from 'lucide-react'

interface VideoModalProps {
  isOpen: boolean
  onClose: () => void
  videoId?: string
  videoUrl?: string
  platform?: 'youtube' | 'vimeo' | 'self-hosted' | 'adobe-ccv' | 'google-drive'
}

export default function VideoModal({
  isOpen,
  onClose,
  videoId,
  videoUrl,
  platform = 'youtube',
}: VideoModalProps) {
  const [isLoading, setIsLoading] = useState(true)
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      setIsLoading(true) // Reset loading state when modal opens
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) {
      window.addEventListener('keydown', handleEscape)
    }
    return () => window.removeEventListener('keydown', handleEscape)
  }, [isOpen, onClose])

  const getEmbedUrl = () => {
    if (platform === 'youtube' && videoId) {
      return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`
    }
    if (platform === 'vimeo' && videoId) {
      return `https://player.vimeo.com/video/${videoId}?autoplay=1&playsinline=1`
    }
    if (platform === 'adobe-ccv' && videoId) {
      return `https://www-ccv.adobe.io/v1/player/ccv/${videoId}/embed?api_key=behance1&bgcolor=%23191919&autoplay=true`
    }
    if (platform === 'google-drive' && videoId) {
      return `https://drive.google.com/file/d/${videoId}/preview?autoplay=1`
    }
    return videoUrl
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={onClose}
          >
            <div
              className="relative w-full max-w-5xl aspect-video bg-black rounded-xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-colors"
                aria-label="Close video"
              >
                <X size={20} />
              </button>

              {/* Loading state */}
              {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-black">
                  <div className="text-center">
                    <Loader2 className="w-12 h-12 text-white animate-spin mx-auto mb-4" />
                    <p className="text-white text-sm">Loading video...</p>
                  </div>
                </div>
              )}

              {/* Video iframe or player - Only load when modal is open */}
              {isOpen && getEmbedUrl() ? (
                <iframe
                  src={getEmbedUrl()}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  loading="eager"
                  onLoad={() => setIsLoading(false)}
                  style={{ opacity: isLoading ? 0 : 1, transition: 'opacity 0.3s' }}
                />
              ) : !getEmbedUrl() ? (
                <div className="w-full h-full flex items-center justify-center text-white">
                  Video URL not provided
                </div>
              ) : null}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

