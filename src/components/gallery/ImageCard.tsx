import { GeneratedImage } from '@/lib/types'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Download, ArrowClockwise, Trash } from '@phosphor-icons/react'
import { motion } from 'framer-motion'

interface ImageCardProps {
  image: GeneratedImage
  onCreateVariation?: (image: GeneratedImage) => void
  onDownload?: (image: GeneratedImage) => void
  onDelete?: (imageId: string) => void
}

export function ImageCard({ image, onCreateVariation, onDownload, onDelete }: ImageCardProps) {
  const handleDownload = () => {
    const link = document.createElement('a')
    link.href = image.url
    link.download = `generated-${image.id}.png`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    onDownload?.(image)
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="group overflow-hidden hover:shadow-xl transition-shadow duration-200">
        <div className="relative aspect-square overflow-hidden bg-muted">
          <img
            src={image.url}
            alt={image.prompt}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-2">
            <Button
              size="sm"
              variant="secondary"
              onClick={() => onCreateVariation?.(image)}
              className="bg-white/90 hover:bg-white"
            >
              <ArrowClockwise size={16} weight="bold" />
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
              onClick={() => onDelete?.(image.id)}
            >
              <Trash size={16} weight="bold" />
            </Button>
          </div>
        </div>
        <div className="p-3 space-y-2">
          <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
            {image.prompt}
          </p>
          {image.style && (
            <Badge variant="outline" className="text-xs">
              {image.style}
            </Badge>
          )}
        </div>
      </Card>
    </motion.div>
  )
}
