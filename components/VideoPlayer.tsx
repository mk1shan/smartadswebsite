'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, X, Pause, Volume2, VolumeX } from 'lucide-react'
import Image from 'next/image'

interface VideoPlayerProps {
  src: string
  poster?: string
  autoplay?: boolean
  loop?: boolean
  muted?: boolean
  className?: string
  thumbnail?: string
  showControls?: boolean
}

export default function VideoPlayer({
  src,
  poster,
  autoplay = false,
  loop = false,
  muted = true,
  className = '',
  thumbnail,
  showControls = true,
}: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(autoplay)
  const [isMuted, setIsMuted] = useState(muted)
  const [isLoaded, setIsLoaded] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (autoplay && videoRef.current) {
      videoRef.current.play().catch(() => {
        // Autoplay blocked, user will need to interact
      })
    }
  }, [autoplay])

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  return (
    <div className={`relative group ${className}`}>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        loop={loop}
        muted={isMuted}
        playsInline
        className="w-full h-full object-cover rounded-xl"
        onLoadedData={() => setIsLoaded(true)}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        preload="metadata" // Only load metadata, not full video
      />

      {/* Thumbnail overlay (shows before video loads) */}
      {!isLoaded && thumbnail && (
        <div className="absolute inset-0">
          <Image
            src={thumbnail}
            alt="Video thumbnail"
            fill
            className="object-cover rounded-xl"
            loading="lazy"
          />
        </div>
      )}

      {/* Play/Pause overlay */}
      {showControls && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors rounded-xl">
          <motion.button
            onClick={togglePlay}
            className="w-16 h-16 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? (
              <Pause className="text-primary-600" size={24} fill="currentColor" />
            ) : (
              <Play className="text-primary-600 ml-1" size={24} fill="currentColor" />
            )}
          </motion.button>

          {/* Mute button */}
          <button
            onClick={toggleMute}
            className="absolute bottom-4 right-4 w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-colors"
            aria-label={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
          </button>
        </div>
      )}
    </div>
  )
}

