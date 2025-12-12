import { GeneratedImage } from '@/lib/types'
import { getEngineDisplayName } from '@/lib/ai-service'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Download, ArrowClockwise, Trash, MagnifyingGlass, ArrowsOut, Sparkle } from '@phosphor-icons/react'
import { motion } from 'framer-motion'

interface ImageCardProps {
  image: GeneratedImage
  onCreateVariation?: (image: GeneratedImage) => void
  onDownload?: (image: GeneratedImage) => void
  onDelete?: (imageId: string) => void
  onView?: (image: GeneratedImage) => void
  onUpscale?: (image: GeneratedImage) => void
  onEnhance?: (imageId: string) => void
}

export function ImageCard({ image, onCreateVariation, onDownload, onDelete, onView, onUpscale, onEnhance }: ImageCardProps) {
  const handleDownload = async () => {
    try {
      if (image.url.startsWith('data:')) {
        const link = document.createElement('a')
        link.href = image.url
        link.download = `generated-${image.id}.png`
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        onDownload?.(image)
        return
      }
      
      const response = await fetch(image.url, {
        mode: 'cors',
      })
      
      if (!response.ok) {
        throw new Error('Failed to fetch image')
      }
      
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `generated-${image.id}.png`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
      onDownload?.(image)
    } catch (error) {
      console.error('Download failed:', error)
      
      const link = document.createElement('a')
      link.href = image.url
      link.target = '_blank'
      link.download = `generated-${image.id}.png`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      onDownload?.(image)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="group overflow-hidden hover:shadow-xl hover:shadow-primary/20 transition-all duration-200 border-border/50 hover:border-primary/50">
        <div 
          className="relative aspect-square overflow-hidden bg-muted cursor-pointer"
          onClick={() => onView?.(image)}
        >
          <img
            src={image.url}
            alt={image.prompt}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-center pb-4 gap-2">
            <Button
              size="sm"
              variant="secondary"
              onClick={(e) => {
                e.stopPropagation()
                onView?.(image)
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
                onUpscale?.(image)
              }}
              className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg"
              title="Upscale Image"
            >
              <ArrowsOut size={16} weight="bold" />
            </Button>
            <Button
              size="sm"
              variant="secondary"
              onClick={(e) => {
                e.stopPropagation()
                onEnhance?.(image.id)
              }}
              className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg"
              title="Enhance Image"
            >
              <Sparkle size={16} weight="bold" />
            </Button>
            <Button
              size="sm"
              variant="secondary"
              onClick={(e) => {
                e.stopPropagation()
                onCreateVariation?.(image)
              }}
              className="bg-white text-black hover:bg-white/90 shadow-lg"
            >
              <ArrowClockwise size={16} weight="bold" />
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
                onDelete?.(image.id)
              }}
              className="shadow-lg"
            >
              <Trash size={16} weight="bold" />
            </Button>
          </div>
        </div>
        <div className="p-3 space-y-2">
          <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
            {image.prompt}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {image.engine && (
              <Badge variant="outline" className="text-xs bg-accent/10 text-accent-foreground border-accent/30">
                {getEngineDisplayName(image.engine)}
              </Badge>
            )}
            {image.style && (
              <Badge variant="outline" className="text-xs">
                {image.style}
              </Badge>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  )
}
