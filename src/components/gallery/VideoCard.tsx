import { GeneratedVideo } from '@/lib/types'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Download, Play, Trash } from '@phosphor-icons/react'
import { motion } from 'framer-motion'
import { useState } from 'react'

interface VideoCardProps {
  video: GeneratedVideo
  onDownload?: (video: GeneratedVideo) => void
  onDelete?: (videoId: string) => void
}

export function VideoCard({ video, onDownload, onDelete }: VideoCardProps) {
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
      <Card className="group overflow-hidden hover:shadow-xl transition-shadow duration-200">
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
              <img
                src={video.thumbnailUrl}
                alt={video.prompt}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-2">
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => setIsPlaying(true)}
                  className="bg-white/90 hover:bg-white"
                >
                  <Play size={16} weight="fill" />
                </Button>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={handleDownload}
                  className="bg-white/90 hover:bg-white"
                >
                  <Download size={16} weight="bold" />
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => onDelete?.(video.id)}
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
