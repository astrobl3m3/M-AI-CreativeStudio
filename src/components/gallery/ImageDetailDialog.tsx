import { GeneratedImage } from '@/lib/types'
import { getEngineDisplayName } from '@/lib/ai-service'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Download, ArrowSquareOut, Copy, ArrowsOut, Sparkle } from '@phosphor-icons/react'
import { toast } from 'sonner'

interface ImageDetailDialogProps {
  image: GeneratedImage | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onUpscale?: (image: GeneratedImage) => void
  onEnhance?: (imageId: string) => void
}

export function ImageDetailDialog({ image, open, onOpenChange, onUpscale, onEnhance }: ImageDetailDialogProps) {
  if (!image) return null

  const handleDownload = async () => {
    try {
      if (image.url.startsWith('data:')) {
        const link = document.createElement('a')
        link.href = image.url
        link.download = `generated-${image.id}.png`
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        toast.success('Image downloaded')
      } else {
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
        toast.success('Image downloaded')
      }
    } catch (error) {
      console.error('Download failed:', error)
      
      const link = document.createElement('a')
      link.href = image.url
      link.target = '_blank'
      link.download = `generated-${image.id}.png`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      
      toast.info('Image opened in new tab - right-click to save', {
        description: 'Due to CORS restrictions, please save manually'
      })
    }
  }

  const handleOpen = () => {
    window.open(image.url, '_blank')
  }

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(image.prompt)
    toast.success('Prompt copied to clipboard')
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle>Image Details</DialogTitle>
          <DialogDescription>
            View and download generated image
          </DialogDescription>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto space-y-4">
          <div className="relative aspect-square overflow-hidden rounded-lg bg-muted">
            <img
              src={image.url}
              alt={image.prompt}
              className="w-full h-full object-contain"
            />
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-medium">Prompt</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleCopyPrompt}
                  className="gap-2"
                >
                  <Copy size={16} />
                  Copy
                </Button>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {image.prompt}
              </p>
            </div>

            <Separator />

            <div className="flex flex-wrap gap-2">
              {image.engine && (
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Engine</p>
                  <Badge variant="outline" className="bg-accent/10 text-accent-foreground border-accent/30">
                    {getEngineDisplayName(image.engine)}
                  </Badge>
                </div>
              )}
              {image.style && (
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Style</p>
                  <Badge variant="outline">{image.style}</Badge>
                </div>
              )}
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">Created</p>
                <Badge variant="outline">
                  {new Date(image.createdAt).toLocaleString()}
                </Badge>
              </div>
            </div>

            {image.parameters && (
              <>
                <Separator />
                <div className="space-y-2">
                  <h3 className="text-sm font-medium">Generation Parameters</h3>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    {image.parameters.steps && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Steps:</span>
                        <span>{image.parameters.steps}</span>
                      </div>
                    )}
                    {image.parameters.guidanceScale && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Guidance:</span>
                        <span>{image.parameters.guidanceScale}</span>
                      </div>
                    )}
                    {image.parameters.strength && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Strength:</span>
                        <span>{image.parameters.strength.toFixed(2)}</span>
                      </div>
                    )}
                    {image.parameters.seed && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Seed:</span>
                        <span>{image.parameters.seed}</span>
                      </div>
                    )}
                  </div>
                  {image.parameters.negativePrompt && (
                    <div className="space-y-1 pt-2">
                      <p className="text-xs text-muted-foreground">Negative Prompt:</p>
                      <p className="text-xs">{image.parameters.negativePrompt}</p>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t">
          <Button variant="outline" onClick={handleOpen} className="gap-2">
            <ArrowSquareOut size={18} />
            Open in New Tab
          </Button>
          <Button onClick={handleDownload} className="gap-2">
            <Download size={18} />
            Download
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
