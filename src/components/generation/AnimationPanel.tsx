import { useState, useRef } from 'react'
import { GenerationParameters } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Play, UploadSimple, X, CaretDown, CaretUp } from '@phosphor-icons/react'
import { toast } from 'sonner'

interface AnimationPanelProps {
  onAnimate: (imageUrl: string, prompt: string, parameters: GenerationParameters) => void
  isGenerating: boolean
}

export function AnimationPanel({ onAnimate, isGenerating }: AnimationPanelProps) {
  const [prompt, setPrompt] = useState('')
  const [sourceImage, setSourceImage] = useState<string | null>(null)
  const [animationStyle, setAnimationStyle] = useState<'smooth' | 'dynamic' | 'cinematic'>('smooth')
  const [cameraMotion, setCameraMotion] = useState<'static' | 'pan' | 'zoom' | 'orbit'>('static')
  const [videoDuration, setVideoDuration] = useState([5])
  const [showAdvanced, setShowAdvanced] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      toast.error('Please select a valid image file')
      return
    }

    const reader = new FileReader()
    reader.onloadend = () => {
      setSourceImage(reader.result as string)
    }
    reader.readAsDataURL(file)
  }

  const handleAnimate = () => {
    if (!sourceImage) {
      toast.error('Please select an image to animate')
      return
    }

    const parameters: GenerationParameters = {
      animationStyle,
      cameraMotion,
      videoDuration: videoDuration[0],
    }

    onAnimate(sourceImage, prompt, parameters)
  }

  return (
    <div className="h-full flex flex-col">
      <div className="p-6 space-y-6 flex-1 overflow-y-auto">
        <div>
          <h2 className="text-xl font-semibold mb-2 flex items-center gap-2">
            <Play size={24} weight="fill" className="text-accent" />
            Image Animation
          </h2>
          <p className="text-sm text-muted-foreground">
            Animate static images with Grok Animation
          </p>
        </div>

        <Card className="p-4 border-dashed">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            className="hidden"
          />
          
          {sourceImage ? (
            <div className="relative">
              <img
                src={sourceImage}
                alt="Source"
                className="w-full h-48 object-contain rounded-lg bg-muted"
              />
              <Button
                variant="destructive"
                size="sm"
                className="absolute top-2 right-2"
                onClick={() => setSourceImage(null)}
              >
                <X size={16} />
              </Button>
            </div>
          ) : (
            <button
              onClick={() => fileInputRef.current?.click()}
              className="w-full h-48 flex flex-col items-center justify-center gap-3 hover:bg-muted/50 rounded-lg transition-colors"
              disabled={isGenerating}
            >
              <UploadSimple size={40} className="text-muted-foreground" />
              <div className="text-center">
                <p className="text-sm font-medium">Upload Image to Animate</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Click to select an image
                </p>
              </div>
            </button>
          )}
        </Card>

        <div className="space-y-2">
          <Label htmlFor="animation-prompt">Animation Description (Optional)</Label>
          <Textarea
            id="animation-prompt"
            placeholder="Describe the motion you want... (e.g., 'Gentle zoom in with slight parallax effect')"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            rows={3}
            disabled={isGenerating}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="animation-style">Animation Style</Label>
            <Select 
              value={animationStyle} 
              onValueChange={(value: 'smooth' | 'dynamic' | 'cinematic') => setAnimationStyle(value)} 
              disabled={isGenerating}
            >
              <SelectTrigger id="animation-style">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="smooth">Smooth</SelectItem>
                <SelectItem value="dynamic">Dynamic</SelectItem>
                <SelectItem value="cinematic">Cinematic</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="camera-motion">Camera Motion</Label>
            <Select 
              value={cameraMotion} 
              onValueChange={(value: 'static' | 'pan' | 'zoom' | 'orbit') => setCameraMotion(value)} 
              disabled={isGenerating}
            >
              <SelectTrigger id="camera-motion">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="static">Static</SelectItem>
                <SelectItem value="pan">Pan</SelectItem>
                <SelectItem value="zoom">Zoom</SelectItem>
                <SelectItem value="orbit">Orbit</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label>Duration: {videoDuration}s</Label>
          <Slider
            value={videoDuration}
            onValueChange={setVideoDuration}
            min={2}
            max={10}
            step={1}
            disabled={isGenerating}
          />
          <p className="text-xs text-muted-foreground">
            Animation length from 2 to 10 seconds
          </p>
        </div>
      </div>

      <div className="p-6 border-t border-border">
        <Button
          onClick={handleAnimate}
          disabled={isGenerating || !sourceImage}
          className="w-full gap-2"
          size="lg"
        >
          <Play size={20} weight="fill" />
          {isGenerating ? 'Animating...' : 'Animate Image'}
        </Button>
      </div>
    </div>
  )
}
