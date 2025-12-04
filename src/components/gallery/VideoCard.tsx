import { GeneratedVideo } from '@/lib/types'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Download, Play, Trash, MagnifyingGlass } from '@phosphor-icons/react'
import { motion } from 'framer-motion'
import { useState } from 'react'

interface VideoCardProps {
  video: GeneratedVideo
  onDownload?: (video: GeneratedVideo) => void
  onDelete?: (videoId: string) => void
  onView?: (video: GeneratedVideo) => void
}

export function VideoCard({ video, onDownload, onDelete, onView }: VideoCardProps) {
  const [isPlaying, setIsPlaying] = useState(false)

  const handleDownload = () => {
    const link = document.createElement('a')
    link.href = video.url
    link.download = `generated-${video.id}.mp4`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    onDownload?.(video)
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="group overflow-hidden hover:shadow-xl hover:shadow-primary/20 transition-all duration-200 border-border/50 hover:border-primary/50">
        <div className="relative aspect-square overflow-hidden bg-muted">
          {isPlaying ? (
            <video
              src={video.url}
              className="w-full h-full object-cover"
              autoPlay
              loop
              controls
              onPause={() => setIsPlaying(false)}
            />
          ) : (
            <>
              <div 
                className="cursor-pointer w-full h-full"
                onClick={() => onView?.(video)}
              >
                <img
                  src={video.thumbnailUrl}
                  alt={video.prompt}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-center pb-4 gap-2">
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={(e) => {
                    e.stopPropagation()
                    onView?.(video)
                  }}
                  className="bg-white text-black hover:bg-white/90 shadow-lg"
                >
                  <MagnifyingGlass size={16} weight="bold" />
                </Button>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={(e) => {
                    e.stopPropagation()
                    setIsPlaying(true)
                  }}
                  className="bg-white text-black hover:bg-white/90 shadow-lg"
                >
                  <Play size={16} weight="fill" />
                </Button>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={(e) => {
                    e.stopPropagation()
                    handleDownload()
                  }}
                  className="bg-white text-black hover:bg-white/90 shadow-lg"
                >
                  <Download size={16} weight="bold" />
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={(e) => {
                    e.stopPropagation()
                    onDelete?.(video.id)
                  }}
                  className="shadow-lg"
                >
                  <Trash size={16} weight="bold" />
                </Button>
              </div>
            </>
          )}
        </div>
        <div className="p-3 space-y-2">
          <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
            {video.prompt}
          </p>
          <Badge variant="outline" className="text-xs">
            {video.duration}s
          </Badge>
        </div>
      </Card>
    </motion.div>
  )
}
