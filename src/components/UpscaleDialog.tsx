import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import { ArrowsOut, Check } from '@phosphor-icons/react'
import { GeneratedImage } from '@/lib/types'

interface UpscaleDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  image: GeneratedImage | null
  onUpscale: (imageId: string, scale: number, model: 'esrgan' | 'realesrgan' | 'swinir') => void
  isProcessing: boolean
}

export function UpscaleDialog({
  open,
  onOpenChange,
  image,
  onUpscale,
  isProcessing
}: UpscaleDialogProps) {
  const [scale, setScale] = useState([2])
  const [model, setModel] = useState<'esrgan' | 'realesrgan' | 'swinir'>('realesrgan')

  const handleUpscale = () => {
    if (!image) return
    onUpscale(image.id, scale[0], model)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <ArrowsOut size={24} weight="bold" className="text-primary" />
            Upscale Image
          </DialogTitle>
          <DialogDescription>
            Enhance image resolution and quality using AI upscaling models.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {image && (
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <img
                  src={image.url}
                  alt="Preview"
                  className="w-32 h-32 object-cover rounded-lg border-2 border-border"
                />
              </div>
              <div className="flex-1 space-y-2">
                <div>
                  <Label className="text-xs text-muted-foreground">Original Prompt</Label>
                  <p className="text-sm mt-1">{image.prompt}</p>
                </div>
                {image.engine && (
                  <div>
                    <Label className="text-xs text-muted-foreground">Engine</Label>
                    <p className="text-sm mt-1">{image.engine}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Upscale Model</Label>
              <Select value={model} onValueChange={(v) => setModel(v as any)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="realesrgan">
                    <div className="flex flex-col items-start">
                      <span className="font-medium">Real-ESRGAN</span>
                      <span className="text-xs text-muted-foreground">Best for photos and realistic images</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="esrgan">
                    <div className="flex flex-col items-start">
                      <span className="font-medium">ESRGAN</span>
                      <span className="text-xs text-muted-foreground">Balanced quality and speed</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="swinir">
                    <div className="flex flex-col items-start">
                      <span className="font-medium">SwinIR</span>
                      <span className="text-xs text-muted-foreground">Advanced transformer-based upscaling</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Upscale Factor</Label>
                <span className="text-sm font-medium text-primary">{scale[0]}x</span>
              </div>
              <Slider
                value={scale}
                onValueChange={setScale}
                min={2}
                max={4}
                step={1}
                className="py-2"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>2x (faster)</span>
                <span>4x (best quality)</span>
              </div>
            </div>
          </div>

          <div className="bg-muted/50 rounded-lg p-4 space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <Check size={16} className="text-primary flex-shrink-0" />
              <span>Requires Replicate, Stability AI, or Clipdrop API key</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Check size={16} className="text-primary flex-shrink-0" />
              <span>Processing time: 10-30 seconds depending on scale</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Check size={16} className="text-primary flex-shrink-0" />
              <span>Result will be saved to gallery automatically</span>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-4 border-t">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isProcessing}
          >
            Cancel
          </Button>
          <Button
            onClick={handleUpscale}
            disabled={!image || isProcessing}
            className="gap-2"
          >
            <ArrowsOut size={18} weight="bold" />
            {isProcessing ? 'Upscaling...' : 'Upscale Image'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
