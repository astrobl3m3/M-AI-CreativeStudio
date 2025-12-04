import { GeneratedVideo } from '@/lib/types'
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
import { Download, ArrowSquareOut, Copy } from '@phosphor-icons/react'
import { toast } from 'sonner'

interface VideoDetailDialogProps {
  video: GeneratedVideo | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function VideoDetailDialog({ video, open, onOpenChange }: VideoDetailDialogProps) {
  if (!video) return null

  const handleDownload = () => {
    if (video.url.startsWith('data:')) {
      const link = document.createElement('a')
      link.href = video.url
      link.download = `generated-${video.id}.mp4`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    } else {
      fetch(video.url)
        .then(response => response.blob())
        .then(blob => {
          const url = window.URL.createObjectURL(blob)
          const link = document.createElement('a')
          link.href = url
          link.download = `generated-${video.id}.mp4`
          document.body.appendChild(link)
          link.click()
          document.body.removeChild(link)
          window.URL.revokeObjectURL(url)
        })
        .catch(error => {
          console.error('Download failed:', error)
          toast.error('Failed to download video')
        })
    }
    toast.success('Video downloaded')
  }

  const handleOpen = () => {
    window.open(video.url, '_blank')
  }

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(video.prompt)
    toast.success('Prompt copied to clipboard')
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle>Video Details</DialogTitle>
          <DialogDescription>
            View and download generated video
          </DialogDescription>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto space-y-4">
          <div className="relative aspect-video overflow-hidden rounded-lg bg-muted">
            <video
              src={video.url}
              className="w-full h-full object-contain"
              controls
              autoPlay
              loop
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
                {video.prompt}
              </p>
            </div>

            <Separator />

            <div className="flex flex-wrap gap-4">
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">Duration</p>
                <Badge variant="outline">{video.duration}s</Badge>
              </div>
              {video.engine && (
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Engine</p>
                  <Badge variant="secondary" className="bg-accent/20">
                    {getEngineDisplayName(video.engine)}
                  </Badge>
                </div>
              )}
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">Created</p>
                <Badge variant="outline">
                  {new Date(video.createdAt).toLocaleString()}
                </Badge>
              </div>
            </div>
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
